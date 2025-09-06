import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Save, Building2, CreditCard, Phone, Mail } from 'lucide-react'
import toast from 'react-hot-toast'

const Settings = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      bankName: 'Allied Bank Limited',
      accountTitle: 'RS 50 Games',
      accountNumber: '1234567890123456',
      iban: 'PK36ABPA0000001234567890',
      branchCode: '1234',
      phone: '+92 300 1234567',
      email: 'info@rs50games.com',
      ticketPrice: '50',
      maxTickets: '10',
      drawInterval: '24'
    }
  })

  const onSubmit = (data) => {
    console.log('Settings saved:', data)
    toast.success('Settings saved successfully!')
  }

  return (
    <div>
      <div className="header">
        <h1 className="text-3xl font-bold text-gray-800">System Settings</h1>
        <p className="text-gray-600 mt-2">Manage your lottery system configuration</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-2">
          <div className="card">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <Building2 className="h-5 w-5 mr-2 text-blue-600" />
              Bank Information
            </h2>
            
            <div className="form-group">
              <label className="form-label">Bank Name</label>
              <input
                {...register('bankName', { required: 'Bank name is required' })}
                className="form-input"
                placeholder="Enter bank name"
              />
              {errors.bankName && (
                <p className="text-red-500 text-sm mt-1">{errors.bankName.message}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Account Title</label>
              <input
                {...register('accountTitle', { required: 'Account title is required' })}
                className="form-input"
                placeholder="Enter account title"
              />
              {errors.accountTitle && (
                <p className="text-red-500 text-sm mt-1">{errors.accountTitle.message}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Account Number</label>
              <input
                {...register('accountNumber', { required: 'Account number is required' })}
                className="form-input"
                placeholder="Enter account number"
              />
              {errors.accountNumber && (
                <p className="text-red-500 text-sm mt-1">{errors.accountNumber.message}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">IBAN</label>
              <input
                {...register('iban', { required: 'IBAN is required' })}
                className="form-input"
                placeholder="Enter IBAN"
              />
              {errors.iban && (
                <p className="text-red-500 text-sm mt-1">{errors.iban.message}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Branch Code</label>
              <input
                {...register('branchCode', { required: 'Branch code is required' })}
                className="form-input"
                placeholder="Enter branch code"
              />
              {errors.branchCode && (
                <p className="text-red-500 text-sm mt-1">{errors.branchCode.message}</p>
              )}
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <Phone className="h-5 w-5 mr-2 text-green-600" />
              Contact Information
            </h2>
            
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                {...register('phone', { required: 'Phone number is required' })}
                className="form-input"
                placeholder="Enter phone number"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                className="form-input"
                placeholder="Enter email address"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <h3 className="text-lg font-semibold mt-6 mb-4">Game Settings</h3>
            
            <div className="form-group">
              <label className="form-label">Ticket Price (Rs.)</label>
              <input
                {...register('ticketPrice', { 
                  required: 'Ticket price is required',
                  min: { value: 1, message: 'Price must be at least Rs. 1' }
                })}
                type="number"
                className="form-input"
                placeholder="Enter ticket price"
              />
              {errors.ticketPrice && (
                <p className="text-red-500 text-sm mt-1">{errors.ticketPrice.message}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Max Tickets per User</label>
              <input
                {...register('maxTickets', { 
                  required: 'Max tickets is required',
                  min: { value: 1, message: 'Must allow at least 1 ticket' }
                })}
                type="number"
                className="form-input"
                placeholder="Enter max tickets"
              />
              {errors.maxTickets && (
                <p className="text-red-500 text-sm mt-1">{errors.maxTickets.message}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Draw Interval (Hours)</label>
              <input
                {...register('drawInterval', { 
                  required: 'Draw interval is required',
                  min: { value: 1, message: 'Interval must be at least 1 hour' }
                })}
                type="number"
                className="form-input"
                placeholder="Enter draw interval"
              />
              {errors.drawInterval && (
                <p className="text-red-500 text-sm mt-1">{errors.drawInterval.message}</p>
              )}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex justify-end">
            <button type="submit" className="btn btn-primary">
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Settings
