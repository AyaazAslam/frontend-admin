import React, { useState, useEffect } from 'react'
import { Clock, Play, Pause, RotateCcw, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'

const CountdownControl = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })
  const [isRunning, setIsRunning] = useState(true)
  const [customTime, setCustomTime] = useState({
    days: 0,
    hours: 24,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    let interval = null
    if (isRunning) {
      interval = setInterval(() => {
        setTimeLeft(prevTime => {
          if (prevTime.days === 0 && prevTime.hours === 0 && prevTime.minutes === 0 && prevTime.seconds === 0) {
            setIsRunning(false)
            toast.success('Draw time reached!')
            return { days: 0, hours: 0, minutes: 0, seconds: 0 }
          }
          
          if (prevTime.seconds > 0) {
            return { ...prevTime, seconds: prevTime.seconds - 1 }
          } else if (prevTime.minutes > 0) {
            return { ...prevTime, minutes: prevTime.minutes - 1, seconds: 59 }
          } else if (prevTime.hours > 0) {
            return { ...prevTime, hours: prevTime.hours - 1, minutes: 59, seconds: 59 }
          } else if (prevTime.days > 0) {
            return { ...prevTime, days: prevTime.days - 1, hours: 23, minutes: 59, seconds: 59 }
          }
          return prevTime
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  const handleStart = () => {
    setIsRunning(true)
    toast.success('Countdown started!')
  }

  const handlePause = () => {
    setIsRunning(false)
    toast.success('Countdown paused!')
  }

  const handleReset = () => {
    setIsRunning(false)
    setTimeLeft(customTime)
    toast.success('Countdown reset!')
  }

  const handleSetCustomTime = () => {
    setTimeLeft(customTime)
    setIsRunning(false)
    toast.success('Custom time set!')
  }

  return (
    <div>
      <div className="header">
        <h1 className="text-3xl font-bold text-gray-800">Countdown Control</h1>
        <p className="text-gray-600 mt-2">Manage the draw countdown timer</p>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Clock className="h-5 w-5 mr-2 text-blue-600" />
            Current Countdown
          </h2>
          
          <div className="text-center mb-6">
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-blue-100 rounded-lg p-4">
                <div className="text-3xl font-bold text-blue-600">{timeLeft.days}</div>
                <div className="text-sm text-gray-600">Days</div>
              </div>
              <div className="bg-blue-100 rounded-lg p-4">
                <div className="text-3xl font-bold text-blue-600">{timeLeft.hours}</div>
                <div className="text-sm text-gray-600">Hours</div>
              </div>
              <div className="bg-blue-100 rounded-lg p-4">
                <div className="text-3xl font-bold text-blue-600">{timeLeft.minutes}</div>
                <div className="text-sm text-gray-600">Minutes</div>
              </div>
              <div className="bg-blue-100 rounded-lg p-4">
                <div className="text-3xl font-bold text-blue-600">{timeLeft.seconds}</div>
                <div className="text-sm text-gray-600">Seconds</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            {!isRunning ? (
              <button onClick={handleStart} className="btn btn-success">
                <Play className="h-4 w-4 mr-2" />
                Start
              </button>
            ) : (
              <button onClick={handlePause} className="btn btn-danger">
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </button>
            )}
            <button onClick={handleReset} className="btn btn-primary">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </button>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-green-600" />
            Set Custom Time
          </h2>
          
          <div className="space-y-4">
            <div className="form-group">
              <label className="form-label">Days</label>
              <input
                type="number"
                min="0"
                max="365"
                value={customTime.days}
                onChange={(e) => setCustomTime(prev => ({ ...prev, days: parseInt(e.target.value) || 0 }))}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Hours</label>
              <input
                type="number"
                min="0"
                max="23"
                value={customTime.hours}
                onChange={(e) => setCustomTime(prev => ({ ...prev, hours: parseInt(e.target.value) || 0 }))}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Minutes</label>
              <input
                type="number"
                min="0"
                max="59"
                value={customTime.minutes}
                onChange={(e) => setCustomTime(prev => ({ ...prev, minutes: parseInt(e.target.value) || 0 }))}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Seconds</label>
              <input
                type="number"
                min="0"
                max="59"
                value={customTime.seconds}
                onChange={(e) => setCustomTime(prev => ({ ...prev, seconds: parseInt(e.target.value) || 0 }))}
                className="form-input"
              />
            </div>

            <button onClick={handleSetCustomTime} className="btn btn-primary w-full">
              Set Custom Time
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4">Quick Presets</h2>
        <div className="grid grid-4">
          <button 
            onClick={() => {
              setCustomTime({ days: 0, hours: 1, minutes: 0, seconds: 0 })
              setTimeLeft({ days: 0, hours: 1, minutes: 0, seconds: 0 })
              setIsRunning(false)
            }}
            className="btn btn-secondary"
          >
            1 Hour
          </button>
          <button 
            onClick={() => {
              setCustomTime({ days: 0, hours: 6, minutes: 0, seconds: 0 })
              setTimeLeft({ days: 0, hours: 6, minutes: 0, seconds: 0 })
              setIsRunning(false)
            }}
            className="btn btn-secondary"
          >
            6 Hours
          </button>
          <button 
            onClick={() => {
              setCustomTime({ days: 0, hours: 12, minutes: 0, seconds: 0 })
              setTimeLeft({ days: 0, hours: 12, minutes: 0, seconds: 0 })
              setIsRunning(false)
            }}
            className="btn btn-secondary"
          >
            12 Hours
          </button>
          <button 
            onClick={() => {
              setCustomTime({ days: 1, hours: 0, minutes: 0, seconds: 0 })
              setTimeLeft({ days: 1, hours: 0, minutes: 0, seconds: 0 })
              setIsRunning(false)
            }}
            className="btn btn-secondary"
          >
            24 Hours
          </button>
        </div>
      </div>
    </div>
  )
}

export default CountdownControl
