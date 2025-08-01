'use client'

import { useState, useEffect } from 'react'
import { FaSearch, FaFilter, FaStar, FaMapMarkerAlt, FaUtensils, FaTshirt, FaShoppingCart, FaPills, FaEllipsisH, FaMap, FaList, FaTimes, FaSlidersH } from 'react-icons/fa'
import Link from 'next/link'
import LoadingSpinner from '../../components/LoadingSpinner'
import Skeleton from '../../components/Skeleton'
import ErrorBoundary from '../../components/ErrorBoundary'
import DarkModeToggle from '../../components/DarkModeToggle'
import MapView from '../components/MapView'
import InfoNote from '../../components/InfoNote'

const categories = [
  { id: 'comida', name: 'Comida', icon: FaUtensils, color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' },
  { id: 'ropa', name: 'Ropa', icon: FaTshirt, color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
  { id: 'abarrotes', name: 'Abarrotes', icon: FaShoppingCart, color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' },
  { id: 'farmacia', name: 'Farmacia', icon: FaPills, color: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' },
  { id: 'otros', name: 'Otros', icon: FaEllipsisH, color: 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400' },
]

const mockProducts = [
  {
    id: 1,
    name: 'Tacos de Pastor',
    vendor: 'Doña María',
    price: '$25',
    rating: 4.8,
    distance: '0.5 km',
    image: '/api/placeholder/150/150',
    category: 'comida',
    isMobile: false,
    lastLocationUpdate: '2 min'
  },
  {
    id: 2,
    name: 'Camiseta Básica',
    vendor: 'Tienda Central',
    price: '$150',
    rating: 4.5,
    distance: '1.2 km',
    image: '/api/placeholder/150/150',
    category: 'ropa',
    isMobile: false,
    lastLocationUpdate: '5 min'
  },
  {
    id: 3,
    name: 'Aceite de Oliva',
    vendor: 'Abarrotes El Bueno',
    price: '$85',
    rating: 4.9,
    distance: '0.8 km',
    image: '/api/placeholder/150/150',
    category: 'abarrotes',
    isMobile: false,
    lastLocationUpdate: '1 min'
  },
  {
    id: 4,
    name: 'Paracetamol',
    vendor: 'Farmacia San José',
    price: '$45',
    rating: 4.7,
    distance: '1.5 km',
    image: '/api/placeholder/150/150',
    category: 'farmacia',
    isMobile: false,
    lastLocationUpdate: '3 min'
  },
  {
    id: 5,
    name: 'Quesadillas de Queso',
    vendor: 'El Rincón Mexicano',
    price: '$30',
    rating: 4.6,
    distance: '0.3 km',
    image: '/api/placeholder/150/150',
    category: 'comida',
    isMobile: false,
    lastLocationUpdate: '1 min'
  },
  {
    id: 6,
    name: 'Pantalón Vaquero',
    vendor: 'Boutique Fashion',
    price: '$280',
    rating: 4.4,
    distance: '2.1 km',
    image: '/api/placeholder/150/150',
    category: 'ropa',
    isMobile: false,
    lastLocationUpdate: '4 min'
  },
  {
    id: 7,
    name: 'Paletas de Fresa',
    vendor: 'Paletero Juan',
    price: '$15',
    rating: 4.9,
    distance: '0.2 km',
    image: '/api/placeholder/150/150',
    category: 'comida',
    isMobile: true,
    lastLocationUpdate: '30 seg'
  },
  {
    id: 8,
    name: 'Elotes con Todo',
    vendor: 'Elotero Carlos',
    price: '$20',
    rating: 4.7,
    distance: '0.1 km',
    image: '/api/placeholder/150/150',
    category: 'comida',
    isMobile: true,
    lastLocationUpdate: '1 min'
  },
  {
    id: 9,
    name: 'Tamales de Pollo',
    vendor: 'Tamalera María',
    price: '$18',
    rating: 4.6,
    distance: '0.4 km',
    image: '/api/placeholder/150/150',
    category: 'comida',
    isMobile: true,
    lastLocationUpdate: '2 min'
  }
]

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [filteredProducts, setFilteredProducts] = useState(mockProducts)
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list')
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationPermission, setLocationPermission] = useState<'granted' | 'denied' | 'pending'>('pending')

  useEffect(() => {
    // Simular carga inicial
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Solicitar ubicación del usuario
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
          setLocationPermission('granted')
        },
        (error) => {
          console.error('Error getting location:', error)
          setLocationPermission('denied')
        }
      )
    }
  }, [])

  useEffect(() => {
    // Filtrar productos
    let filtered = mockProducts

    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.vendor.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    setFilteredProducts(filtered)
  }, [searchTerm, selectedCategory])

  const handleVendorSelect = (vendor: any) => {
    console.log('Vendor selected:', vendor)
    // Aquí se puede navegar al perfil del vendedor o mostrar más detalles
  }

  if (isLoading) {
    return (
      <div className="min-h-screen gradient-primary flex items-center justify-center">
        <LoadingSpinner size="lg" text="Buscando productos..." />
      </div>
    )
  }

  // Si está en modo mapa, mostrar la vista de mapa
  if (viewMode === 'map') {
    return (
      <ErrorBoundary>
        <div className="min-h-screen flex flex-col">
          <header className="nav-header">
            <div className="container-responsive py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                    <FaTimes className="text-xl" />
                  </Link>
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="Buscar productos o vendedores..."
                      className="input-search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                <button
                  onClick={() => setViewMode('list')}
                  className="btn-secondary flex items-center gap-2 py-2 px-4 text-sm"
                >
                  <FaList />
                  Lista
                </button>
              </div>
            </div>
          </header>
          <div className="flex-1 relative">
            <MapView searchTerm={searchTerm} category={selectedCategory} userLocation={userLocation || undefined} />
          </div>
          <DarkModeToggle />
        </div>
      </ErrorBoundary>
    )
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen gradient-primary">
        <DarkModeToggle />
        
        {/* Header */}
        <header className="nav-header">
          <div className="container-responsive py-4">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                ← Volver
              </Link>
              
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="¿Qué estás buscando?"
                  className="input-search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`p-3 rounded-xl transition-all duration-200 ${
                    showFilters 
                      ? 'bg-black dark:bg-white text-white dark:text-black' 
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  <FaSlidersH />
                </button>
                
                <div className="flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      viewMode === 'list' 
                        ? 'bg-white dark:bg-gray-700 shadow-sm' 
                        : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    <FaList />
                  </button>
                  {(() => {
                    const isMap = viewMode === ('map' as typeof viewMode);
                    return (
                      <button
                        onClick={() => setViewMode('map')}
                        className={`p-2 rounded-lg transition-all duration-200 ${
                          isMap
                            ? 'bg-white dark:bg-gray-700 shadow-sm'
                            : 'text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        <FaMap />
                      </button>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Location Status */}
        {locationPermission === 'granted' && userLocation && (
          <div className="status-success border-b">
            <div className="container-responsive py-3">
              <div className="flex items-center gap-2 text-sm">
                <FaMapMarkerAlt />
                <span>Ubicación detectada - Verás vendedores cercanos</span>
              </div>
            </div>
          </div>
        )}

        {locationPermission === 'denied' && (
          <div className="status-warning border-b">
            <div className="container-responsive py-3">
              <div className="flex items-center gap-2 text-sm">
                <FaMapMarkerAlt />
                <span>Ubicación no disponible - Activa la ubicación para ver vendedores cercanos</span>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        {showFilters && (
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <div className="container-responsive py-4">
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">Filtros</h3>
                <div className="grid grid-cols-5 gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(selectedCategory === category.id ? '' : category.id)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 ${
                        selectedCategory === category.id
                          ? 'bg-black dark:bg-white text-white dark:text-black'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      <category.icon className="text-lg" />
                      <span className="text-xs font-medium text-center">
                        {category.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products */}
        <section className="pb-20">
          <div className="container-responsive py-6">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                {filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.id}`}
                    className="card-elevated hover:shadow-xl transition-all duration-200 cursor-pointer group hover:scale-105 transform"
                  >
                    <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-xl mb-4 flex items-center justify-center">
                      <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <FaShoppingCart className="text-gray-500 dark:text-gray-400 text-xl" />
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-black dark:group-hover:text-white transition-colors">
                          {product.name}
                        </h3>
                        {product.isMobile && (
                          <div className="flex items-center gap-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-1 rounded-full text-xs">
                            <FaMapMarkerAlt className="text-xs" />
                            <span>Móvil</span>
                          </div>
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {product.vendor}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xl text-gray-900 dark:text-white">
                          {product.price}
                        </span>
                        
                        <div className="flex items-center gap-1">
                          <FaStar className="text-yellow-400 text-sm" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {product.rating}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <FaMapMarkerAlt />
                        <span>{product.distance}</span>
                      </div>
                      
                      {product.isMobile && (
                        <div className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400">
                          <FaMapMarkerAlt className="text-xs" />
                          <span>Actualizado hace {product.lastLocationUpdate}</span>
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaSearch className="text-gray-400 text-3xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  No se encontraron productos
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Intenta con otros términos de búsqueda o categorías
                </p>
                <button
                  onClick={() => setViewMode('map')}
                  className="btn-primary flex items-center gap-2 mx-auto"
                >
                  <FaMap />
                  Ver en Mapa
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Info Note */}
        <InfoNote 
          id="search-page-info"
          title="🔍 Pantalla de Búsqueda"
        >
          • Busca por producto o vendedor<br/>
          • Filtra por categorías<br/>
          • Cambia entre lista y mapa<br/>
          • Ve la ubicación de vendedores
        </InfoNote>
      </div>
    </ErrorBoundary>
  )
} 