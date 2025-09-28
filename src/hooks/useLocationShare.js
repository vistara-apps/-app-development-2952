import { useState, useEffect, useCallback } from 'react'
import QRCode from 'qrcode'

export const useLocationShare = () => {
  const [locationData, setLocationData] = useState(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [qrDataUrl, setQrDataUrl] = useState(null)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [isExpired, setIsExpired] = useState(false)

  // Timer effect
  useEffect(() => {
    if (!locationData || !locationData.expiresAt) return

    const timer = setInterval(() => {
      const now = Date.now()
      const remaining = Math.max(0, Math.floor((locationData.expiresAt - now) / 1000))
      
      setTimeRemaining(remaining)
      
      if (remaining <= 0) {
        setIsExpired(true)
        clearLocation()
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [locationData])

  const getCurrentPosition = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
          })
        },
        (error) => {
          let message = 'Unable to get your location'
          switch (error.code) {
            case error.PERMISSION_DENIED:
              message = 'Location access denied. Please enable location permissions.'
              break
            case error.POSITION_UNAVAILABLE:
              message = 'Location information is unavailable.'
              break
            case error.TIMEOUT:
              message = 'Location request timed out.'
              break
          }
          reject(new Error(message))
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      )
    })
  }

  const reverseGeocode = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
        {
          headers: {
            'User-Agent': 'PinPointShare/1.0'
          }
        }
      )
      
      if (!response.ok) {
        throw new Error('Failed to get address')
      }
      
      const data = await response.json()
      return data.display_name || `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
    } catch (error) {
      console.error('Geocoding error:', error)
      return `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
    }
  }

  const generateQRCode = async (locationData) => {
    try {
      const qrData = {
        type: 'location',
        address: locationData.address,
        coordinates: {
          lat: locationData.latitude,
          lng: locationData.longitude
        },
        instructions: locationData.instructions,
        expiresAt: locationData.expiresAt,
        shareId: locationData.shareId
      }

      // Create a URL that can be opened in maps
      const mapsUrl = `https://www.google.com/maps?q=${locationData.latitude},${locationData.longitude}`
      
      // Create QR code content
      const qrContent = JSON.stringify({
        ...qrData,
        mapsUrl
      })

      const qrDataUrl = await QRCode.toDataURL(qrContent, {
        width: 256,
        margin: 2,
        color: {
          dark: '#1e293b',
          light: '#ffffff'
        }
      })

      return qrDataUrl
    } catch (error) {
      console.error('QR generation error:', error)
      throw new Error('Failed to generate QR code')
    }
  }

  const captureLocation = useCallback(async (instructions = '', expiryHours = 1) => {
    setIsCapturing(true)
    setIsExpired(false)

    try {
      // Get current position
      const position = await getCurrentPosition()
      
      // Get address
      const address = await reverseGeocode(position.latitude, position.longitude)
      
      // Create location data
      const shareId = Date.now().toString(36) + Math.random().toString(36).substr(2)
      const expiresAt = Date.now() + (expiryHours * 60 * 60 * 1000)
      
      const newLocationData = {
        shareId,
        latitude: position.latitude,
        longitude: position.longitude,
        address,
        instructions,
        createdAt: Date.now(),
        expiresAt,
        accuracy: position.accuracy
      }

      setLocationData(newLocationData)
      
      // Generate QR code
      const qrUrl = await generateQRCode(newLocationData)
      setQrDataUrl(qrUrl)

      // Set initial time remaining
      setTimeRemaining(Math.floor((expiresAt - Date.now()) / 1000))

    } catch (error) {
      console.error('Location capture error:', error)
      throw error
    } finally {
      setIsCapturing(false)
    }
  }, [])

  const clearLocation = useCallback(() => {
    setLocationData(null)
    setQrDataUrl(null)
    setTimeRemaining(0)
    setIsExpired(false)
  }, [])

  return {
    locationData,
    isCapturing,
    captureLocation,
    clearLocation,
    qrDataUrl,
    timeRemaining,
    isExpired
  }
}