'use client'
import { useState, useEffect, useCallback } from 'react'
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api'
import { FaMapMarkerAlt, FaCrosshairs, FaSave, FaCheck, FaTimes, FaLocationArrow } from 'react-icons/fa'

interface LocationPickerProps {
  onLocationSelect: (location: { lat: number; lng: number; address: string }) => void
  initialLocation?: { lat: number; lng: number; address: string } | null
}

const mapContainerStyle = {
  width: '100%',
  height: '400px'
}

const defaultCenter = {
  lat: 19.4326,
  lng: -99.1332
}

export default function LocationPicker({ onLocationSelect, initialLocation }: LocationPickerProps) {
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number; address: string } | null>(initialLocation || null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [map, setMap] = useState<google.maps.Map | null>(null)
  const [geocoder, setGeocoder] = useState<google.maps.Geocoder | null>(null)

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
    libraries: ['places']
  })

  useEffect(() => {
    if (isLoaded && window.google) {
      setGeocoder(new google.maps.Geocoder())
    }
  }, [isLoaded])

  const onMapLoad = useCallback((map: google.maps.Map) => {
    setMap(map)
  }, [])

  const handleMapClick = useCallback(async (event: google.maps.MapMouseEvent) => {
    if (!event.latLng || !geocoder) return

    const lat = event.latLng.lat()
    const lng = event.latLng.lng()

    setIsLoading(true)
    try {
      const result = await geocoder.geocode({ location: { lat, lng } })
      const address = result.results[0]?.formatted_address || 'Dirección no disponible'
      
      setSelectedLocation({ lat, lng, address })
    } catch (error) {
      console.error('Error geocoding:', error)
      setSelectedLocation({ lat, lng, address: 'Dirección no disponible' })
    } finally {
      setIsLoading(false)
    }
  }, [geocoder])

  const handleGetCurrentLocation = useCallback(() => {
    if (!geocoder) return

    if (navigator.geolocation) {
      setIsLoading(true)
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude
          const lng = position.coords.longitude

          try {
            const result = await geocoder.geocode({ location: { lat, lng } })
            const address = result.results[0]?.formatted_address || 'Dirección no disponible'
            
            setSelectedLocation({ lat, lng, address })
            
            if (map) {
              map.panTo({ lat, lng })
              map.setZoom(16)
            }
          } catch (error) {
            console.error('Error geocoding:', error)
            setSelectedLocation({ lat, lng, address: 'Dirección no disponible' })
          } finally {
            setIsLoading(false)
          }
        },
        (error) => {
          console.error('Error getting location:', error)
          setIsLoading(false)
        }
      )
    }
  }, [geocoder, map])

  const handleSaveLocation = useCallback(() => {
    if (selectedLocation) {
      onLocationSelect(selectedLocation)
      setIsSaved(true)
      
      // Reset saved state after 2 seconds
      setTimeout(() => setIsSaved(false), 2000)
    }
  }, [selectedLocation, onLocationSelect])

  const handleManualAddressChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (selectedLocation) {
      setSelectedLocation({
        ...selectedLocation,
        address: event.target.value
      })
    }
  }, [selectedLocation])

  if (loadError) {
    return (
      <div className="card-elevated text-center space-y-4">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto">
          <FaTimes className="text-red-500 text-2xl" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Error al cargar el mapa
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Verifica tu conexión a internet y la configuración de Google Maps
        </p>
      </div>
    )
  }

  if (!isLoaded) {
    return (
      <div className="card-elevated text-center space-y-4">
        <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto animate-spin">
          <FaMapMarkerAlt className="text-gray-400 text-2xl" />
        </div>
        <p className="text-gray-600 dark:text-gray-400 font-medium">
          Cargando mapa...
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={selectedLocation ? { lat: selectedLocation.lat, lng: selectedLocation.lng } : defaultCenter}
          zoom={selectedLocation ? 16 : 13}
          onLoad={onMapLoad}
          onClick={handleMapClick}
          options={{
            zoomControl: false,
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false,
            styles: [
              {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
              }
            ]
          }}
        >
          {selectedLocation && (
            <Marker
              position={{ lat: selectedLocation.lat, lng: selectedLocation.lng }}
              icon={{
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="14" fill="#000000" stroke="#ffffff" stroke-width="2"/>
                    <circle cx="16" cy="16" r="6" fill="#ffffff"/>
                  </svg>
                `),
                scaledSize: new google.maps.Size(32, 32)
              }}
            />
          )}
        </GoogleMap>

        {/* Loading Indicator */}
        {isLoading && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 border-2 border-gray-300 border-t-black dark:border-t-white rounded-full animate-spin"></div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  Obteniendo dirección...
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Get Current Location Button */}
        <button
          onClick={handleGetCurrentLocation}
          className="absolute top-4 right-4 btn-floating"
          title="Usar mi ubicación actual"
        >
          <FaLocationArrow />
        </button>
      </div>

      {/* Location Details */}
      {selectedLocation && (
        <div className="card-elevated space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center">
              <FaMapMarkerAlt className="text-white dark:text-black text-xl" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 dark:text-white">
                Ubicación Seleccionada
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Haz clic en el mapa para cambiar la ubicación
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Dirección
              </label>
              <input
                type="text"
                value={selectedLocation.address}
                onChange={handleManualAddressChange}
                className="input-field"
                placeholder="Dirección de tu negocio"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Latitud
                </label>
                <input
                  type="text"
                  value={selectedLocation.lat.toFixed(6)}
                  readOnly
                  className="input-field bg-gray-50 dark:bg-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Longitud
                </label>
                <input
                  type="text"
                  value={selectedLocation.lng.toFixed(6)}
                  readOnly
                  className="input-field bg-gray-50 dark:bg-gray-700"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSaveLocation}
              disabled={!selectedLocation}
              className="btn-primary flex items-center gap-2 flex-1"
            >
              {isSaved ? (
                <>
                  <FaCheck />
                  ¡Guardado!
                </>
              ) : (
                <>
                  <FaSave />
                  Guardar Ubicación
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="card space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0">
            <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 text-sm" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
              ¿Cómo seleccionar tu ubicación?
            </h4>
            <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Haz clic en el mapa para marcar tu ubicación exacta</li>
              <li>• Usa el botón de ubicación actual para usar tu GPS</li>
              <li>• Puedes editar la dirección manualmente si es necesario</li>
              <li>• Esta ubicación aparecerá en las búsquedas de los clientes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
} 