import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Trophy, Upload, Plus, Trash2, Edit, Camera } from 'lucide-react'
import toast from 'react-hot-toast'

const WinnerControl = () => {
  const [winners, setWinners] = useState([
    { id: 1, name: 'Ahmad Ali', amount: 'Rs. 10,000', ticket: 'T-001234', image: null, isActive: true },
    { id: 2, name: 'Sara Khan', amount: 'Rs. 5,000', ticket: 'T-001235', image: null, isActive: true },
    { id: 3, name: 'Muhammad Hassan', amount: 'Rs. 2,500', ticket: 'T-001236', image: null, isActive: true }
  ])
  const [showAddForm, setShowAddForm] = useState(false)
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = (data) => {
    const newWinner = {
      id: winners.length + 1,
      name: data.name,
      amount: data.amount,
      ticket: data.ticket,
      image: null,
      isActive: true
    }
    setWinners([...winners, newWinner])
    setShowAddForm(false)
    reset()
    toast.success('Winner added successfully!')
  }

  const handleImageUpload = (winnerId, file) => {
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setWinners(winners.map(winner => 
          winner.id === winnerId 
            ? { ...winner, image: e.target.result }
            : winner
        ))
        toast.success('Image uploaded successfully!')
      }
      reader.readAsDataURL(file)
    }
  }

  const toggleWinnerStatus = (winnerId) => {
    setWinners(winners.map(winner => 
      winner.id === winnerId 
        ? { ...winner, isActive: !winner.isActive }
        : winner
    ))
    toast.success('Winner status updated!')
  }

  const deleteWinner = (winnerId) => {
    setWinners(winners.filter(winner => winner.id !== winnerId))
    toast.success('Winner deleted!')
  }

  return (
    <div>
      <div className="header">
        <h1 className="text-3xl font-bold text-gray-800">Winner Management</h1>
        <p className="text-gray-600 mt-2">Manage lottery winners and their information</p>
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold flex items-center">
            <Trophy className="h-5 w-5 mr-2 text-yellow-600" />
            Winners List
          </h2>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn btn-primary"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Winner
          </button>
        </div>

        {showAddForm && (
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold mb-4">Add New Winner</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-3">
              <div className="form-group">
                <label className="form-label">Winner Name</label>
                <input
                  {...register('name', { required: 'Name is required' })}
                  className="form-input"
                  placeholder="Enter winner name"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Prize Amount</label>
                <input
                  {...register('amount', { required: 'Amount is required' })}
                  className="form-input"
                  placeholder="e.g., Rs. 5,000"
                />
                {errors.amount && (
                  <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Ticket Number</label>
                <input
                  {...register('ticket', { required: 'Ticket number is required' })}
                  className="form-input"
                  placeholder="e.g., T-001234"
                />
                {errors.ticket && (
                  <p className="text-red-500 text-sm mt-1">{errors.ticket.message}</p>
                )}
              </div>

              <div className="col-span-3 flex justify-end space-x-4">
                <button 
                  type="button" 
                  onClick={() => setShowAddForm(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add Winner
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Winner</th>
                <th>Prize Amount</th>
                <th>Ticket Number</th>
                <th>Image</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {winners.map((winner) => (
                <tr key={winner.id}>
                  <td>
                    <div className="font-medium">{winner.name}</div>
                  </td>
                  <td>
                    <div className="font-bold text-green-600">{winner.amount}</div>
                  </td>
                  <td>
                    <div className="font-mono text-sm">{winner.ticket}</div>
                  </td>
                  <td>
                    <div className="flex items-center">
                      {winner.image ? (
                        <img 
                          src={winner.image} 
                          alt={winner.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Camera className="h-6 w-6 text-gray-400" />
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(winner.id, e.target.files[0])}
                        className="ml-2 text-sm"
                      />
                    </div>
                  </td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      winner.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {winner.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => toggleWinnerStatus(winner.id)}
                        className={`btn ${winner.isActive ? 'btn-danger' : 'btn-success'} text-xs`}
                      >
                        {winner.isActive ? 'Hide' : 'Show'}
                      </button>
                      <button
                        onClick={() => deleteWinner(winner.id)}
                        className="btn btn-danger text-xs"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4">Bulk Actions</h2>
        <div className="flex space-x-4">
          <button 
            onClick={() => {
              setWinners(winners.map(winner => ({ ...winner, isActive: true })))
              toast.success('All winners activated!')
            }}
            className="btn btn-success"
          >
            Activate All
          </button>
          <button 
            onClick={() => {
              setWinners(winners.map(winner => ({ ...winner, isActive: false })))
              toast.success('All winners deactivated!')
            }}
            className="btn btn-danger"
          >
            Deactivate All
          </button>
          <button 
            onClick={() => {
              setWinners([])
              toast.success('All winners cleared!')
            }}
            className="btn btn-danger"
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  )
}

export default WinnerControl
