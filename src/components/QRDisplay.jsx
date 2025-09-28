import React from 'react'
import { Share2, RotateCcw, Clock, MapPin, MessageSquare } from 'lucide-react'
import Button from './ui/Button'
import Timer from './ui/Timer'

const QRDisplay = ({ 
  locationData, 
  qrDataUrl, 
  timeRemaining, 
  onShare, 
  onNewLocation 
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-primary mb-2">
          Your Location QR Code
        </h2>
        <p className="text-gray-600 text-sm">
          Share this QR code with couriers or contacts
        </p>
      </div>

      {/* QR Code Display */}
      <div className="card text-center">
        <div className="bg-white p-4 rounded-lg inline-block">
          <img 
            src={qrDataUrl} 
            alt="Location QR Code" 
            className="w-48 h-48 mx-auto"
          />
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <Timer timeRemaining={timeRemaining} />
        </div>
      </div>

      {/* Location Details */}
      <div className="card space-y-3">
        <div className="flex items-start space-x-3">
          <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-primary text-sm">Location</p>
            <p className="text-gray-600 text-sm leading-relaxed">
              {locationData.address}
            </p>
          </div>
        </div>
        
        {locationData.instructions && (
          <div className="flex items-start space-x-3">
            <MessageSquare className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-primary text-sm">Instructions</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {locationData.instructions}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          variant="primary"
          onClick={onShare}
          className="w-full"
        >
          <Share2 className="w-5 h-5 mr-2" />
          Share QR Code
        </Button>
        
        <Button
          variant="secondary"
          onClick={onNewLocation}
          className="w-full"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Create New Location
        </Button>
      </div>
    </div>
  )
}

export default QRDisplay