import React from 'react'
import { ArrowLeft, Download, MessageCircle, Mail, Copy } from 'lucide-react'
import Button from './ui/Button'

const ShareOptions = ({ qrDataUrl, locationData, onBack }) => {
  const shareUrl = `${window.location.origin}/location/${locationData.shareId}`
  
  const handleDownload = () => {
    const link = document.createElement('a')
    link.download = 'pinpoint-location-qr.png'
    link.href = qrDataUrl
    link.click()
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      alert('Link copied to clipboard!')
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        // Convert data URL to blob for sharing
        const response = await fetch(qrDataUrl)
        const blob = await response.blob()
        const file = new File([blob], 'location-qr.png', { type: 'image/png' })
        
        await navigator.share({
          title: 'My Location - PinPoint Share',
          text: `Here's my location: ${locationData.address}${locationData.instructions ? '\n\nInstructions: ' + locationData.instructions : ''}`,
          files: [file]
        })
      } catch (err) {
        // Fallback to text sharing if file sharing fails
        try {
          await navigator.share({
            title: 'My Location - PinPoint Share',
            text: `Here's my location: ${locationData.address}${locationData.instructions ? '\n\nInstructions: ' + locationData.instructions : ''}\n\nView on map: ${shareUrl}`,
          })
        } catch (err2) {
          console.error('Share failed:', err2)
          handleCopyLink()
        }
      }
    } else {
      handleCopyLink()
    }
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`Here's my location: ${locationData.address}${locationData.instructions ? '\n\nInstructions: ' + locationData.instructions : ''}\n\nView on map: ${shareUrl}`)
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  const handleSMS = () => {
    const text = encodeURIComponent(`Here's my location: ${locationData.address}${locationData.instructions ? '\n\nInstructions: ' + locationData.instructions : ''}\n\nView on map: ${shareUrl}`)
    window.open(`sms:?body=${text}`)
  }

  const handleEmail = () => {
    const subject = encodeURIComponent('My Location - PinPoint Share')
    const body = encodeURIComponent(`Here's my location:\n\n${locationData.address}${locationData.instructions ? '\n\nDelivery Instructions:\n' + locationData.instructions : ''}\n\nView on map: ${shareUrl}`)
    window.open(`mailto:?subject=${subject}&body=${body}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button
          variant="secondary"
          onClick={onBack}
          className="p-2 w-10 h-10"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-xl font-semibold text-primary">Share Options</h2>
          <p className="text-gray-600 text-sm">Choose how to share your location</p>
        </div>
      </div>

      {/* QR Code Preview */}
      <div className="card text-center">
        <img 
          src={qrDataUrl} 
          alt="Location QR Code" 
          className="w-32 h-32 mx-auto rounded-lg"
        />
      </div>

      {/* Sharing Options */}
      <div className="space-y-3">
        <Button
          variant="primary"
          onClick={handleNativeShare}
          className="w-full"
        >
          <Share2 className="w-5 h-5 mr-2" />
          Share via Apps
        </Button>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="secondary"
            onClick={handleWhatsApp}
            className="flex flex-col items-center py-4 space-y-1"
          >
            <MessageCircle className="w-6 h-6 text-green-500" />
            <span className="text-sm">WhatsApp</span>
          </Button>
          
          <Button
            variant="secondary"
            onClick={handleSMS}
            className="flex flex-col items-center py-4 space-y-1"
          >
            <MessageCircle className="w-6 h-6 text-blue-500" />
            <span className="text-sm">SMS</span>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="secondary"
            onClick={handleEmail}
            className="flex flex-col items-center py-4 space-y-1"
          >
            <Mail className="w-6 h-6 text-red-500" />
            <span className="text-sm">Email</span>
          </Button>
          
          <Button
            variant="secondary"
            onClick={handleDownload}
            className="flex flex-col items-center py-4 space-y-1"
          >
            <Download className="w-6 h-6 text-gray-600" />
            <span className="text-sm">Download</span>
          </Button>
        </div>

        <Button
          variant="secondary"
          onClick={handleCopyLink}
          className="w-full"
        >
          <Copy className="w-5 h-5 mr-2" />
          Copy Link
        </Button>
      </div>
    </div>
  )
}

export default ShareOptions