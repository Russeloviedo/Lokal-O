'use client'

import { useState, useEffect } from 'react'
import { FaMapMarkerAlt, FaRoute, FaTimes, FaPhone } from 'react-icons/fa'

interface Vendor {
  id: string
  name: string
  businessName: string
  products: string[]
  rating: number
  distance: number
  location: { lat: number; lng: number }
}

interface MapViewProps {
  vendors?: Vendor[]
  onVendorSelect?: (vendor: Vendor) => void
  selectedVendor?: Vendor | null
  searchTerm?: string
  category?: string
  userLocation?: { lat: number; lng: number }
}

export default function MapView({ vendors = [], onVendorSelect, selectedVendor, searchTerm, category, userLocation }: MapViewProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Datos mock para cuando no se proporcionen vendors
  const mockVendors: Vendor[] = [
    {
      id: '1',
      name: 'Doña María',
      businessName: 'Doña María Tacos',
      products: ['Tacos de Pastor', 'Quesadillas'],
      rating: 4.8,
      distance: 0.5,
      location: { lat: 19.4326, lng: -99.1332 }
    },
    {
      id: '2',
      name: 'Tienda Central',
      businessName: 'Tienda Central',
      products: ['Camiseta Básica', 'Pantalón Vaquero'],
      rating: 4.5,
      distance: 1.2,
      location: { lat: 19.4326, lng: -99.1332 }
    },
    {
      id: '3',
      name: 'Abarrotes El Bueno',
      businessName: 'Abarrotes El Bueno',
      products: ['Aceite de Oliva', 'Arroz'],
      rating: 4.9,
      distance: 0.8,
      location: { lat: 19.4326, lng: -99.1332 }
    }
  ]

  const displayVendors = vendors.length > 0 ? vendors : mockVendors

  useEffect(() => {
    // Simular carga del mapa
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="h-96 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
          <p className="text-gray-600 dark:text-gray-400">Cargando mapa...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="h-96 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaTimes className="text-red-600 dark:text-red-400 text-xl" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Error al cargar el mapa
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Mapa simulado */}
      <div className="h-96 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-xl relative overflow-hidden">
                 {/* Marcadores de vendedores */}
         {displayVendors.map((vendor, index) => (
          <div
            key={vendor.id}
            className={`absolute cursor-pointer transition-all duration-200 ${
              selectedVendor?.id === vendor.id ? 'scale-125' : 'hover:scale-110'
            }`}
            style={{
              left: `${20 + (index * 15)}%`,
              top: `${30 + (index * 10)}%`
            }}
            onClick={() => onVendorSelect?.(vendor)}
          >
            <div className="relative">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                <FaMapMarkerAlt className="text-white text-sm" />
              </div>
              {selectedVendor?.id === vendor.id && (
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Ruta simulada */}
        {selectedVendor && (
          <div className="absolute inset-0 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <path
                d="M 20 50 Q 50 20 80 50"
                stroke="#3B82F6"
                strokeWidth="2"
                fill="none"
                strokeDasharray="5,5"
                className="animate-pulse"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Lista de vendedores */}
      <div className="space-y-2">
                 <h3 className="font-semibold text-gray-900 dark:text-white">
           Vendedores Cercanos ({displayVendors.length})
         </h3>
         <div className="space-y-2 max-h-48 overflow-y-auto">
           {displayVendors.map((vendor) => (
            <div
              key={vendor.id}
              className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                selectedVendor?.id === vendor.id
                  ? 'bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700'
                  : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
              onClick={() => onVendorSelect?.(vendor)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {vendor.businessName}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {vendor.name} • {vendor.distance}km
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-xs ${
                            i < vendor.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      ({vendor.rating})
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full transition-colors"
                    title="Ver ruta"
                  >
                    <FaRoute className="text-sm" />
                  </button>
                  <button
                    className="p-2 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-full transition-colors"
                    title="Contactar"
                  >
                    <FaPhone className="text-sm" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 