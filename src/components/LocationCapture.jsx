import React, { useState } from 'react'
import { MapPin, Clock, MessageSquare } from 'lucide-react'
import Button from './ui/Button'
import Input from './ui/Input'

const LocationCapture = ({ onLocationCapture, isCapturing }) => {
  const [instructions, setInstructions] = useState('')
  const [expiryHours, setExpiryHours] = useState(1)

  const handleCapture = async () => {
    try {
      await onLocationCapture(instructions, expiryHours)
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="bg-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
          <MapPin className="w-10 h-10 text-accent" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-primary mb-2">
            Share Your Location
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Generate a QR code with your exact location and delivery instructions
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-primary mb-2">
            <MessageSquare className="w-4 h-4" />
            <span>Delivery Instructions (Optional)</span>
          </label>
          <Input
            as="textarea"
            placeholder="e.g., Leave by the blue door, Ring doorbell twice..."
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            rows={3}
            className="resize-none"
          />
        </div>

        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-primary mb-2">
            <Clock className="w-4 h-4" />
            <span>Expires After</span>
          </label>
          <select
            value={expiryHours}
            onChange={(e) => setExpiryHours(Number(e.target.value))}
            className="input-field"
          >
            <option value={0.5}>30 minutes</option>
            <option value={1}>1 hour</option>
            <option value={2}>2 hours</option>
            <option value={6}>6 hours</option>
            <option value={24}>24 hours</option>
          </select>
        </div>
      </div>

      <Button
        variant="primary"
        onClick={handleCapture}
        disabled={isCapturing}
        className="w-full"
      >
        {isCapturing ? (
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Getting Location...</span>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5" />
            <span>Capture & Generate QR Code</span>
          </div>
        )}
      </Button>

      <div className="text-xs text-gray-500 text-center space-y-1">
        <p>We'll request access to your location to generate the QR code</p>
        <p>Location data expires automatically after the selected time</p>
      </div>
    </div>
  )
}

export default LocationCapture