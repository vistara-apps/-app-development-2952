import React, { useState, useEffect } from 'react'
import LocationCapture from './components/LocationCapture'
import QRDisplay from './components/QRDisplay'
import ShareOptions from './components/ShareOptions'
import Header from './components/Header'
import { useLocationShare } from './hooks/useLocationShare'

function App() {
  const {
    locationData,
    isCapturing,
    captureLocation,
    clearLocation,
    qrDataUrl,
    timeRemaining,
    isExpired
  } = useLocationShare()

  const [currentStep, setCurrentStep] = useState('capture') // 'capture', 'display', 'share'

  useEffect(() => {
    if (locationData && qrDataUrl) {
      setCurrentStep('display')
    }
    if (isExpired) {
      setCurrentStep('capture')
    }
  }, [locationData, qrDataUrl, isExpired])

  const handleNewLocation = () => {
    clearLocation()
    setCurrentStep('capture')
  }

  const handleShare = () => {
    setCurrentStep('share')
  }

  const handleBackToQR = () => {
    setCurrentStep('display')
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-md">
        {currentStep === 'capture' && (
          <LocationCapture
            onLocationCapture={captureLocation}
            isCapturing={isCapturing}
          />
        )}
        
        {currentStep === 'display' && locationData && qrDataUrl && (
          <QRDisplay
            locationData={locationData}
            qrDataUrl={qrDataUrl}
            timeRemaining={timeRemaining}
            onShare={handleShare}
            onNewLocation={handleNewLocation}
          />
        )}
        
        {currentStep === 'share' && qrDataUrl && (
          <ShareOptions
            qrDataUrl={qrDataUrl}
            locationData={locationData}
            onBack={handleBackToQR}
          />
        )}
      </main>
    </div>
  )
}

export default App