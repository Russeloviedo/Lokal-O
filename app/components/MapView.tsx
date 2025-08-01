'use client'
import { useState, useEffect, useCallback } from 'react'
import { GoogleMap, useJsApiLoader, Marker, InfoWindow, DirectionsRenderer } from '@react-google-maps/api'
import { FaMapMarkerAlt, FaRoute, FaClock, FaPhone, FaWhatsapp, FaTimes, FaStar, FaCrosshairs, FaList } from 'react-icons/fa'

interface Location {
  id: string
  name: string
  lat: number
  lng: number
  address: string
  category: string
  rating: number
  distance: number
  phone: string
  description?: string
}

interface MapViewProps {
  searchTerm: string
  category: string
  userLocation?: { lat: number; lng: number }
  onVendorSelect?: (vendor: Location) => void
}

const mockVendors: Location[] = [
  {
    id: '1',
    name: 'María González',
    lat: 19.4326,
    lng: -99.1332,
    address: 'Av. Insurgentes Sur 123, Ciudad de México',
    category: 'ropa',
    rating: 4.5,
    distance: 0.8,
    phone: '+525512345678',
    description: 'Ropa de mujer y accesorios'
  },
  {
    id: '2',
    name: 'Juan Pérez',
    lat: 19.4300,
    lng: -99.1350,
    address: 'Calle Roma 456, Ciudad de México',
    category: 'comida',
    rating: 4.2,
    distance: 1.2,
    phone: '+525512345679',
    description: 'Tacos y antojitos mexicanos'
  },
  {
    id: '3',
    name: 'Ana Martínez',
    lat: 19.4340,
    lng: -99.1310,
    address: 'Plaza Coyoacán 789, Ciudad de México',
    category: 'abarrotes',
    rating: 4.0,
    distance: 1.5,
    phone: '+525512345680',
    description: 'Productos básicos y artículos del hogar'
  },
  {
    id: '4',
    name: 'Carlos López',
    lat: 19.4280,
    lng: -99.1370,
    address: 'Mercado San Ángel 321, Ciudad de México',
    category: 'farmacia',
    rating: 4.7,
    distance: 2.1,
    phone: '+525512345681',
    description: 'Medicamentos y productos de cuidado personal'
  }
]

const mapContainerStyle = {
  width: '100%',
  height: '100%'
}

const defaultCenter = {
  lat: 19.4326,
  lng: -99.1332
}

export default function MapView({ searchTerm, category, userLocation, onVendorSelect }: MapViewProps) {
  const [selectedVendor, setSelectedVendor] = useState<Location | null>(null)
  const [filteredVendors, setFilteredVendors] = useState<Location[]>([])
  const [showRoute, setShowRoute] = useState(false)
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null)
  const [map, setMap] = useState<google.maps.Map | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
    libraries: ['places']
  })

  useEffect(() => {
    // Filtrar vendedores basado en búsqueda y categoría
    let filtered = mockVendors

    if (searchTerm) {
      filtered = filtered.filter(vendor => 
        vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (category) {
      filtered = filtered.filter(vendor => vendor.category === category)
    }

    setFilteredVendors(filtered)
  }, [searchTerm, category])

  const onMapLoad = useCallback((map: google.maps.Map) => {
    setMap(map)
  }, [])

  const handleVendorClick = useCallback(async (vendor: Location) => {
    setSelectedVendor(vendor)
    
    if (userLocation) {
      setIsLoading(true)
      
      const directionsService = new google.maps.DirectionsService()
      
      try {
        const result = await directionsService.route({
          origin: userLocation,
          destination: { lat: vendor.lat, lng: vendor.lng },
          travelMode: google.maps.TravelMode.DRIVING,
        })
        
        setDirections(result)
        setShowRoute(true)
      } catch (error) {
        console.error('Error calculating route:', error)
      } finally {
        setIsLoading(false)
      }
    }
    
    if (onVendorSelect) {
      onVendorSelect(vendor)
    }
  }, [userLocation, onVendorSelect])

  const handleWhatsAppContact = (vendor: Location) => {
    const message = `Hola ${vendor.name}, me interesa tu producto. ¿Podrías darme más información?`
    const whatsappUrl = `https://wa.me/${vendor.phone}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const clearRoute = () => {
    setDirections(null)
    setShowRoute(false)
  }

  const centerOnUser = () => {
    if (userLocation && map) {
      map.panTo(userLocation)
      map.setZoom(15)
    }
  }

  if (loadError) {
    return (
      <div className="min-h-screen gradient-primary flex items-center justify-center">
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
      </div>
    )
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen gradient-primary flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto animate-spin">
            <FaMapMarkerAlt className="text-gray-400 text-2xl" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 font-medium">
            Cargando mapa...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={userLocation || defaultCenter}
        zoom={userLocation ? 15 : 13}
        onLoad={onMapLoad}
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
        {/* User Marker */}
        {userLocation && (
          <Marker
            position={userLocation}
            icon={{
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" fill="#000000" stroke="#ffffff" stroke-width="2"/>
                  <circle cx="12" cy="12" r="4" fill="#ffffff"/>
                </svg>
              `),
              scaledSize: new google.maps.Size(24, 24)
            }}
            title="Tu ubicación"
          />
        )}

        {/* Vendor Markers */}
        {filteredVendors.map((vendor) => (
          <Marker
            key={vendor.id}
            position={{ lat: vendor.lat, lng: vendor.lng }}
            onClick={() => handleVendorClick(vendor)}
            icon={{
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="14" fill="#000000" stroke="#ffffff" stroke-width="2"/>
                  <path d="M16 8C18.2091 8 20 9.79086 20 12C20 14.2091 18.2091 16 16 16C13.7909 16 12 14.2091 12 12C12 9.79086 13.7909 8 16 8Z" fill="#ffffff"/>
                  <path d="M8 24C8 20.6863 11.5817 18 16 18C20.4183 18 24 20.6863 24 24" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
                </svg>
              `),
              scaledSize: new google.maps.Size(32, 32)
            }}
          />
        ))}

        {/* Info Window */}
        {selectedVendor && (
          <InfoWindow
            position={{ lat: selectedVendor.lat, lng: selectedVendor.lng }}
            onCloseClick={() => setSelectedVendor(null)}
          >
            <div className="p-4 space-y-3 min-w-[280px]">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">
                    {selectedVendor.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {selectedVendor.address}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedVendor(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FaTimes />
                </button>
              </div>
              
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <FaStar className="text-yellow-400" />
                  <span className="font-medium">{selectedVendor.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FaMapMarkerAlt className="text-gray-400" />
                  <span>{selectedVendor.distance} km</span>
                </div>
              </div>
              
              {selectedVendor.description && (
                <p className="text-sm text-gray-600">
                  {selectedVendor.description}
                </p>
              )}
              
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => handleWhatsAppContact(selectedVendor)}
                  className="btn-primary flex items-center gap-2 py-2 px-4 text-sm flex-1"
                >
                  <FaWhatsapp />
                  Contactar
                </button>
                {userLocation && (
                  <button
                    onClick={() => handleVendorClick(selectedVendor)}
                    className="btn-secondary flex items-center gap-2 py-2 px-4 text-sm"
                  >
                    <FaRoute />
                    Ruta
                  </button>
                )}
              </div>
            </div>
          </InfoWindow>
        )}

        {/* Directions Renderer */}
        {directions && showRoute && (
          <DirectionsRenderer
            directions={directions}
            options={{
              suppressMarkers: true,
              polylineOptions: {
                strokeColor: '#000000',
                strokeWeight: 4,
                strokeOpacity: 0.8
              }
            }}
          />
        )}
      </GoogleMap>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 space-y-3">
        {userLocation && (
          <button
            onClick={centerOnUser}
            className="btn-floating"
            title="Centrar en mi ubicación"
          >
            <FaCrosshairs />
          </button>
        )}
        
        {directions && (
          <button
            onClick={clearRoute}
            className="btn-floating"
            title="Limpiar ruta"
          >
            <FaTimes />
          </button>
        )}
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-gray-300 border-t-black dark:border-t-white rounded-full animate-spin"></div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Calculando ruta...
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Vendor List */}
      {filteredVendors.length > 0 && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-4 max-h-48 overflow-y-auto">
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">
              Vendedores Cercanos ({filteredVendors.length})
            </h3>
            <div className="space-y-2">
              {filteredVendors.slice(0, 3).map((vendor) => (
                <div
                  key={vendor.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                  onClick={() => handleVendorClick(vendor)}
                >
                  <div className="w-10 h-10 bg-black dark:bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-white dark:text-black text-sm" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 dark:text-white truncate">
                      {vendor.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                      {vendor.distance} km • {vendor.rating} ⭐
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleWhatsAppContact(vendor)
                    }}
                    className="btn-secondary p-2"
                  >
                    <FaWhatsapp />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 