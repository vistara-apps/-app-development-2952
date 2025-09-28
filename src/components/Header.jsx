import React from 'react'
import { MapPin } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-surface shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-4 max-w-md">
        <div className="flex items-center justify-center space-x-3">
          <div className="bg-accent p-2 rounded-lg">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-primary">PinPoint Share</h1>
            <p className="text-sm text-gray-600">Share your location instantly</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header