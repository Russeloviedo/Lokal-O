'use client'
import { useState, useEffect } from 'react'
import { FaMapMarkerAlt, FaLocationArrow, FaCheck, FaTimes, FaArrowLeft, FaMobile, FaStore } from 'react-icons/fa'
import Link from 'next/link'
import ErrorBoundary from '../../components/ErrorBoundary'
import DarkModeToggle from '../../components/DarkModeToggle'
import InfoNote from '../../components/InfoNote'

interface VendorLocation {
  lat: number
  lng: number
  address: string
  isMobile: boolean
  lastUpdated: Date
}

export default function VendorLocationPage() {
  const [currentLocation, setCurrentLocation] = useState<VendorLocation | null>(null)
  const [isUpdating, setIsUpdating] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [locationHistory, setLocationHistory] = useState<VendorLocation[]>([])

  // Simular ubicación inicial (en producción esto vendría de la base de datos)
  useEffect(() => {
    const mockLocation: VendorLocation = {
      lat: 19.4326,
      lng: -99.1332,
      address: 'Centro de la Ciudad',
      isMobile: false,
      lastUpdated: new Date()
    }
    setCurrentLocation(mockLocation)
    setLocationHistory([mockLocation])
  }, [])

  const getCurrentLocation = () => {
    setIsUpdating(true)
    setError(null)

    if (!navigator.geolocation) {
      setError('La geolocalización no está disponible en tu navegador')
      setIsUpdating(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newLocation: VendorLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          address: `Ubicación actual (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`,
          isMobile: isMobile,
          lastUpdated: new Date()
        }
        
        setCurrentLocation(newLocation)
        setLocationHistory(prev => [...prev, newLocation])
        setIsUpdating(false)
      },
      (error) => {
        setError('No se pudo obtener tu ubicación. Verifica los permisos.')
        setIsUpdating(false)
      }
    )
  }

  const handleToggleMobile = () => {
    setIsMobile(!isMobile)
    if (currentLocation) {
      setCurrentLocation(prev => prev ? { ...prev, isMobile: !isMobile } : null)
    }
  }

  const handleSaveLocation = () => {
    if (!currentLocation) {
      alert('No hay ubicación para guardar')
      return
    }

    setIsUpdating(true)
    
    // Simular guardado
    setTimeout(() => {
      console.log('Ubicación guardada:', currentLocation)
      alert('¡Ubicación actualizada exitosamente! Los clientes podrán encontrarte.')
      setIsUpdating(false)
    }, 1500)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-MX', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <DarkModeToggle />
        
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/vendor/dashboard" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                  <FaArrowLeft className="text-xl" />
                </Link>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    Mi Ubicación
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Actualiza tu ubicación para que los clientes te encuentren
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Tipo de Vendedor */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Tipo de Vendedor
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {isMobile ? 'Móvil' : 'Fijo'}
                  </span>
                  <button
                    onClick={handleToggleMobile}
                    className={`p-2 rounded-lg transition-all ${
                      isMobile 
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {isMobile ? <FaMobile /> : <FaStore />}
                  </button>
                </div>
              </div>
              
              <InfoNote 
                title="Vendedor Móvil"
                id="mobile-vendor-info"
              >
                Si eres vendedor móvil (paletero, elotero, etc.), activa esta opción para que tu ubicación se actualice automáticamente y los clientes puedan encontrarte en tiempo real.
              </InfoNote>
            </div>

            {/* Ubicación Actual */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Ubicación Actual
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={getCurrentLocation}
                    disabled={isUpdating}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all flex items-center gap-2 disabled:opacity-50"
                  >
                    {isUpdating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Actualizando...
                      </>
                    ) : (
                      <>
                        <FaLocationArrow />
                        Actualizar
                      </>
                    )}
                  </button>
                </div>
              </div>

              {currentLocation && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <FaMapMarkerAlt className="text-green-600 dark:text-green-400" />
                        <span className="font-medium text-gray-900 dark:text-white">Coordenadas</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
                      </p>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium text-gray-900 dark:text-white">Última Actualización</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {formatTime(currentLocation.lastUpdated)}
                      </p>
                    </div>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                      <FaCheck className="text-lg" />
                      <span className="font-medium">Ubicación activa</span>
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                      {currentLocation.address}
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
                    <FaTimes className="text-lg" />
                    <span className="font-medium">Error</span>
                  </div>
                  <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                    {error}
                  </p>
                </div>
              )}
            </div>

            {/* Historial de Ubicaciones */}
            {locationHistory.length > 1 && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Historial de Ubicaciones
                </h2>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {locationHistory.slice(-5).reverse().map((location, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FaMapMarkerAlt className="text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {location.address}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {formatTime(location.lastUpdated)}
                          </p>
                        </div>
                      </div>
                      {location.isMobile && (
                        <FaMobile className="text-blue-600 dark:text-blue-400" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Botones de Acción */}
            <div className="flex justify-center gap-4">
              <button
                onClick={handleSaveLocation}
                disabled={!currentLocation || isUpdating}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2 disabled:opacity-50"
              >
                <FaCheck />
                Guardar Ubicación
              </button>
              
              <Link
                href="/vendor/dashboard"
                className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 transform border border-gray-200 dark:border-gray-700 flex items-center gap-2"
              >
                <FaStore />
                Ir al Dashboard
              </Link>
            </div>
          </div>
        </main>

        {/* Info Note */}
        <InfoNote 
          id="location-realtime-info"
          title="📍 Ubicación en Tiempo Real"
        >
          • Actualiza tu ubicación regularmente<br/>
          • Los clientes podrán encontrarte en el mapa<br/>
          • Para vendedores móviles, activa el modo móvil<br/>
          • Tu ubicación se actualiza automáticamente
        </InfoNote>
      </div>
    </ErrorBoundary>
  )
} 