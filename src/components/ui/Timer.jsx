import React from 'react'
import { Clock, AlertTriangle } from 'lucide-react'

const Timer = ({ timeRemaining }) => {
  const formatTime = (seconds) => {
    if (seconds <= 0) return 'Expired'
    
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`
    } else {
      return `${secs}s`
    }
  }

  const isUrgent = timeRemaining <= 300 // 5 minutes or less
  const isExpired = timeRemaining <= 0

  if (isExpired) {
    return (
      <div className="flex items-center justify-center space-x-2 text-red-600">
        <AlertTriangle className="w-4 h-4" />
        <span className="text-sm font-medium">This QR code has expired</span>
      </div>
    )
  }

  return (
    <div className={`flex items-center justify-center space-x-2 ${isUrgent ? 'text-orange-600' : 'text-gray-600'}`}>
      <Clock className={`w-4 h-4 ${isUrgent ? 'animate-pulse' : ''}`} />
      <span className="text-sm font-medium">
        Expires in {formatTime(timeRemaining)}
      </span>
    </div>
  )
}

export default Timer