'use client'
import { useState } from 'react'
import { FaStore, FaBox, FaDollarSign, FaEye, FaEdit, FaPlus, FaChartLine, FaCog, FaSignOutAlt, FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa'
import Link from 'next/link'
import ErrorBoundary from '../../components/ErrorBoundary'
import DarkModeToggle from '../../components/DarkModeToggle'
import InfoNote from '../../components/InfoNote'

interface VendorStats {
  totalProducts: number
  totalValue: number
  lowStockProducts: number
  activeOrders: number
}

export default function VendorDashboardPage() {
  const [stats] = useState<VendorStats>({
    totalProducts: 12,
    totalValue: 2450.00,
    lowStockProducts: 3,
    activeOrders: 2
  })

  const [recentProducts] = useState([
    {
      id: '1',
      name: 'Tacos de Pastor',
      price: 25.00,
      stock: 50,
      category: 'comida',
      imageUrl: null
    },
    {
      id: '2',
      name: 'Camiseta Básica',
      price: 150.00,
      stock: 8,
      category: 'ropa',
      imageUrl: null
    },
    {
      id: '3',
      name: 'Aceite de Oliva',
      price: 89.00,
      stock: 15,
      category: 'abarrotes',
      imageUrl: null
    }
  ])

  const categories = [
    { value: 'comida', label: '🍽️ Comida', color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' },
    { value: 'ropa', label: '👕 Ropa', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
    { value: 'abarrotes', label: '🛒 Abarrotes', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' },
    { value: 'farmacia', label: '💊 Farmacia', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' },
    { value: 'otros', label: '📦 Otros', color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400' }
  ]

  const getCategoryLabel = (category: string) => {
    return categories.find(c => c.value === category)?.label || '📦 Otros'
  }

  const getCategoryColor = (category: string) => {
    return categories.find(c => c.value === category)?.color || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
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
                <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center">
                  <FaStore className="text-white dark:text-black text-xl" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    Panel de Vendedor
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Bienvenido, Doña María
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  href="/vendor/inventory"
                  className="bg-black dark:bg-white text-white dark:text-black font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2"
                >
                  <FaPlus />
                  Agregar Producto
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Productos</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalProducts}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <FaBox className="text-blue-600 dark:text-blue-400 text-xl" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Valor Total</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">${stats.totalValue.toFixed(2)}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <FaDollarSign className="text-green-600 dark:text-green-400 text-xl" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Stock Bajo</p>
                    <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{stats.lowStockProducts}</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                    <FaBox className="text-orange-600 dark:text-orange-400 text-xl" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Pedidos Activos</p>
                    <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{stats.activeOrders}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <FaChartLine className="text-purple-600 dark:text-purple-400 text-xl" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/vendor/inventory"
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaBox className="text-blue-600 dark:text-blue-400 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Gestionar Inventario</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Agregar, editar o eliminar productos</p>
                  </div>
                </div>
              </Link>

              <Link
                href="/vendor/orders"
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaChartLine className="text-green-600 dark:text-green-400 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Ver Pedidos</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Gestionar pedidos activos</p>
                  </div>
                </div>
              </Link>

              <Link
                href="/vendor/location"
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaMapMarkerAlt className="text-orange-600 dark:text-orange-400 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Mi Ubicación</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Actualizar ubicación en tiempo real</p>
                  </div>
                </div>
              </Link>

              <Link
                href="/vendor/profile"
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaCog className="text-purple-600 dark:text-purple-400 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Configuración</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Editar perfil y preferencias</p>
                  </div>
                </div>
              </Link>
            </div>

            {/* Recent Products */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Productos Recientes</h2>
                  <Link
                    href="/vendor/inventory"
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 font-medium"
                  >
                    Ver todos
                  </Link>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {recentProducts.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center">
                          <FaBox className="text-gray-400 text-lg" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{product.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(product.category)}`}>
                              {getCategoryLabel(product.category)}
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Stock: {product.stock}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-bold text-gray-900 dark:text-white">${product.price.toFixed(2)}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Precio</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 p-2">
                            <FaEye />
                          </button>
                          <button className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-200 p-2">
                            <FaEdit />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Business Info */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Información del Negocio</h2>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <FaStore className="text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Doña María Tacos</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Nombre del negocio</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <FaMapMarkerAlt className="text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Av. Reforma 123, CDMX</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Ubicación</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <FaPhone className="text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">+52 55 1234 5678</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Teléfono</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <FaWhatsapp className="text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">+52 55 1234 5678</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">WhatsApp</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Info Note */}
        <InfoNote 
          id="vendor-dashboard-info"
          title="🏪 Panel de Vendedor"
        >
          • Resumen de tu inventario y ventas<br/>
          • Gestiona productos fácilmente<br/>
          • Revisa pedidos activos<br/>
          • Actualiza información del negocio
        </InfoNote>
      </div>
    </ErrorBoundary>
  )
} 