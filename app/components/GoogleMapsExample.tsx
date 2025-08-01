'use client'
import { useState, useEffect } from 'react'
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api'
import { FaMapMarkerAlt, FaSearch, FaRoute, FaWhatsapp } from 'react-icons/fa'
import { GOOGLE_MAPS_CONFIG, isGoogleMapsConfigured } from '../lib/google-maps'

interface ExampleLocation {
  id: string
  name: string
  lat: number
  lng: number
  address: string
  category: string
  rating: number
  phone: string
}

const exampleLocations: ExampleLocation[] = [
  {
    id: '1',
    name: 'Boutique María',
    lat: 19.4326,
    lng: -99.1332,
    address: 'Av. Insurgentes Sur 123, Ciudad de México',
    category: 'ropa',
    rating: 4.5,
    phone: '+525512345678'
  },
  {
    id: '2',
    name: 'Tacos El Pastor',
    lat: 19.4300,
    lng: -99.1350,
    address: 'Calle Roma 456, Ciudad de México',
    category: 'comida',
    rating: 4.2,
    phone: '+525512345679'
  }
]

const mapContainerStyle = {
  width: '100%',
  height: '400px'
}

export default function GoogleMapsExample() {
  const [selectedLocation, setSelectedLocation] = useState<ExampleLocation | null>(null)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_CONFIG.apiKey,
    libraries: ['places']
  })

  useEffect(() => {
    // Obtener ubicación del usuario
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => {
          console.error('Error getting location:', error)
        }
      )
    }
  }, [])

  const handleLocationClick = (location: ExampleLocation) => {
    setSelectedLocation(location)
  }

  const handleWhatsAppContact = (location: ExampleLocation) => {
    const message = `Hola ${location.name}, vi tu negocio en Lokal'O y me interesa. ¿Podrías darme más información?`
    const whatsappUrl = `https://wa.me/${location.phone}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  if (!isGoogleMapsConfigured()) {
    return (
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
          ⚠️ Google Maps no configurado
        </h3>
        <p className="text-yellow-700 dark:text-yellow-300 mb-3">
          Para usar las funcionalidades de mapas, necesitas configurar la API key de Google Maps.
        </p>
        <ol className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
          <li>1. Ve a <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="underline">Google Cloud Console</a></li>
          <li>2. Crea un proyecto y habilita las APIs de Maps</li>
          <li>3. Genera una API key</li>
          <li>4. Agrega la key en tu archivo .env.local</li>
        </ol>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-red-800 dark:text-red-200 mb-2">
          ❌ Error al cargar Google Maps
        </h3>
        <p className="text-red-700 dark:text-red-300">
          Verifica tu API key y conexión a internet.
        </p>
      </div>
    )
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lokalo-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Cargando Google Maps...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">
          🗺️ Ejemplo de Google Maps API
        </h3>
        <p className="text-blue-700 dark:text-blue-300 text-sm">
          Este es un ejemplo de cómo usar las APIs de Google Maps en Lokal'O. 
          Haz clic en los marcadores para ver información de los vendedores.
        </p>
      </div>

      <div className="relative">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={userLocation || GOOGLE_MAPS_CONFIG.defaultCenter}
          zoom={GOOGLE_MAPS_CONFIG.defaultZoom}
          options={{
            zoomControl: true,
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
          {/* Marcador de ubicación del usuario */}
          {userLocation && (
            <Marker
              position={userLocation}
              icon={{
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="8" fill="#3B82F6" stroke="white" stroke-width="2"/>
                    <circle cx="12" cy="12" r="3" fill="white"/>
                  </svg>
                `),
                scaledSize: new google.maps.Size(24, 24)
              }}
              title="Tu ubicación"
            />
          )}

          {/* Marcadores de vendedores */}
          {exampleLocations.map((location) => (
            <Marker
              key={location.id}
              position={{ lat: location.lat, lng: location.lng }}
              onClick={() => handleLocationClick(location)}
              icon={{
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="12" fill="#10B981" stroke="white" stroke-width="2"/>
                    <path d="M16 8C12.686 8 10 10.686 10 14C10 18 16 24 16 24C16 24 22 18 22 14C22 10.686 19.314 8 16 8ZM16 16C14.895 16 14 15.105 14 14C14 12.895 14.895 12 16 12C17.105 12 18 12.895 18 14C18 15.105 17.105 16 16 16Z" fill="white"/>
                  </svg>
                `),
                scaledSize: new google.maps.Size(32, 32)
              }}
            />
          ))}

          {/* Ventana de información */}
          {selectedLocation && (
            <InfoWindow
              position={{ lat: selectedLocation.lat, lng: selectedLocation.lng }}
              onCloseClick={() => setSelectedLocation(null)}
            >
              <div className="p-2 max-w-xs">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  {selectedLocation.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {selectedLocation.address}
                </p>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center">
                    <span className="text-yellow-400">★</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                      {selectedLocation.rating}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                    {selectedLocation.category}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleWhatsAppContact(selectedLocation)}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1 rounded transition-colors"
                  >
                    <FaWhatsapp className="inline mr-1" />
                    Contactar
                  </button>
                  <button
                    onClick={() => {
                      const url = `https://www.google.com/maps/dir/?api=1&destination=${selectedLocation.lat},${selectedLocation.lng}`
                      window.open(url, '_blank')
                    }}
                    className="flex-1 bg-lokalo-500 hover:bg-lokalo-600 text-white text-xs px-3 py-1 rounded transition-colors"
                  >
                    <FaRoute className="inline mr-1" />
                    Ruta
                  </button>
                </div>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>

      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
        <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
          📍 Vendedores de ejemplo
        </h4>
        <div className="space-y-2">
          {exampleLocations.map((location) => (
            <div
              key={location.id}
              className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer transition-colors"
              onClick={() => handleLocationClick(location)}
            >
              <div className="flex-1">
                <h5 className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                  {location.name}
                </h5>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {location.address}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  <span className="text-yellow-400 text-xs">★</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400 ml-1">
                    {location.rating}
                  </span>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                  {location.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 