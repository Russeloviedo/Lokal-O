'use client'

import { useState, useEffect } from 'react'
import { FaMapMarkerAlt, FaLocationArrow, FaTimes, FaCheck } from 'react-icons/fa'

interface Location {
  lat: number
  lng: number
  address: string
}

interface LocationPickerProps {
  onLocationSelect: (location: Location) => void
  initialLocation?: Location | null
}

export default function LocationPicker({ onLocationSelect, initialLocation }: LocationPickerProps) {
  const [location, setLocation] = useState<Location | null>(initialLocation || null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [address, setAddress] = useState(initialLocation?.address || '')

  const getCurrentLocation = () => {
    setIsLoading(true)
    setError(null)

    if (!navigator.geolocation) {
      setError('La geolocalización no está disponible en tu navegador')
      setIsLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newLocation: Location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          address: 'Ubicación actual'
        }
        setLocation(newLocation)
        setAddress('Ubicación actual')
        setIsLoading(false)
      },
      (error) => {
        setError('No se pudo obtener tu ubicación. Verifica los permisos.')
        setIsLoading(false)
      }
    )
  }

  const handleMapClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    
    // Convertir coordenadas del clic a lat/lng simuladas
    const lat = 19.4326 + (y / rect.height - 0.5) * 0.1
    const lng = -99.1332 + (x / rect.width - 0.5) * 0.1
    
    const newLocation: Location = {
      lat,
      lng,
      address: address || `Ubicación seleccionada (${lat.toFixed(4)}, ${lng.toFixed(4)})`
    }
    
    setLocation(newLocation)
  }

  const handleSaveLocation = () => {
    if (location) {
      onLocationSelect({
        ...location,
        address: address || location.address
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Mapa simulado */}
      <div className="relative">
        <div
          className="h-96 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-xl cursor-crosshair relative overflow-hidden"
          onClick={handleMapClick}
        >
          {/* Instrucciones */}
          <div className="absolute top-4 left-4 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Haz clic en el mapa para seleccionar tu ubicación
            </p>
          </div>

          {/* Marcador de ubicación */}
          {location && (
            <div
              className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer"
              style={{
                left: `${50 + (location.lng + 99.1332) * 1000}%`,
                top: `${50 - (location.lat - 19.4326) * 1000}%`
              }}
            >
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                <FaMapMarkerAlt className="text-white text-sm" />
              </div>
            </div>
          )}

          {/* Botón de ubicación actual */}
          <button
            onClick={getCurrentLocation}
            disabled={isLoading}
            className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
            title="Usar ubicación actual"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <FaLocationArrow className="text-blue-600 dark:text-blue-400" />
            )}
          </button>
        </div>
      </div>

      {/* Información de ubicación */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Dirección
          </label>
          <div className="relative">
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="input-field pl-10"
              placeholder="Ej: Av. Reforma 123, CDMX"
            />
            <FaMapMarkerAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Describe tu ubicación para que los clientes te encuentren fácilmente
          </p>
        </div>

        {location && (
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              Ubicación Seleccionada
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Latitud:</span>
                <span className="text-gray-900 dark:text-white">{location.lat.toFixed(6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Longitud:</span>
                <span className="text-gray-900 dark:text-white">{location.lng.toFixed(6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Dirección:</span>
                <span className="text-gray-900 dark:text-white">{location.address}</span>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <FaTimes className="text-red-500 text-sm" />
              <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
          </div>
        )}

        {/* Botón de guardar */}
        <button
          onClick={handleSaveLocation}
          disabled={!location}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FaCheck />
          Guardar Ubicación
        </button>
      </div>

      {/* Instrucciones */}
      <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
          📍 Instrucciones
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
          <li>• Haz clic en el mapa para seleccionar tu ubicación exacta</li>
          <li>• O usa el botón de ubicación actual para detectar automáticamente</li>
          <li>• Completa la dirección para que los clientes te encuentren</li>
          <li>• Esta ubicación será visible para los compradores</li>
        </ul>
      </div>
    </div>
  )
} 