'use client'

import { useState } from 'react'
import { FaArrowLeft, FaChartLine, FaDownload, FaAd, FaUsers, FaDollarSign, FaBox, FaEye, FaStar, FaMapMarkerAlt } from 'react-icons/fa'
import Link from 'next/link'

const mockFormalVendor = {
  name: 'Farmacia Central',
  type: 'formal',
  rating: 4.9,
  reviews: 342,
  location: 'Av. Principal 123, Centro',
  phone: '+52 55 9876 5432',
  description: 'Farmacia establecida con más de 15 años de servicio. Ofrecemos medicamentos, productos de cuidado personal y asesoría farmacéutica.',
  avatar: '🏥',
  totalSales: 15420.00,
  productsCount: 45,
  monthlyVisitors: 1250,
  conversionRate: 8.5
}

const mockStats = [
  { title: 'Ventas del Mes', value: '$15,420', change: '+12%', icon: FaDollarSign, color: 'bg-lokalo-500' },
  { title: 'Productos Activos', value: '45', change: '+3', icon: FaBox, color: 'bg-blue-500' },
  { title: 'Visitas Mensuales', value: '1,250', change: '+8%', icon: FaEye, color: 'bg-purple-500' },
  { title: 'Conversión', value: '8.5%', change: '+2.1%', icon: FaChartLine, color: 'bg-orange-500' }
]

const mockProducts = [
  {
    id: 1,
    name: 'Paracetamol 500mg',
    price: '$45',
    stock: 150,
    sold: 89,
    category: 'Medicamentos',
    status: 'active'
  },
  {
    id: 2,
    name: 'Jabón Antibacterial',
    price: '$25',
    stock: 75,
    sold: 156,
    category: 'Higiene',
    status: 'active'
  },
  {
    id: 3,
    name: 'Vitamina C 1000mg',
    price: '$120',
    stock: 45,
    sold: 23,
    category: 'Suplementos',
    status: 'active'
  },
  {
    id: 4,
    name: 'Protector Solar SPF50',
    price: '$180',
    stock: 30,
    sold: 67,
    category: 'Cuidado Personal',
    status: 'active'
  }
]

const mockReports = [
  { name: 'Reporte de Ventas - Enero 2024', date: '01/02/2024', size: '2.3 MB' },
  { name: 'Análisis de Productos', date: '15/01/2024', size: '1.8 MB' },
  { name: 'Estadísticas de Clientes', date: '01/01/2024', size: '3.1 MB' }
]

export default function FormalVendorProfilePage({ params }: { params: { name: string } }) {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/search" className="text-lokalo-600">
              <FaArrowLeft />
            </Link>
            <h1 className="text-xl font-semibold text-gray-800">Panel de Vendedor Formal</h1>
          </div>
        </div>
      </header>

      {/* Vendor Info */}
      <section className="p-4">
        <div className="max-w-md mx-auto">
          <div className="card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 bg-lokalo-100 rounded-full flex items-center justify-center">
                <span className="text-lokalo-600 text-3xl">{mockFormalVendor.avatar}</span>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800">{mockFormalVendor.name}</h2>
                <p className="text-sm text-gray-600 mb-1">Vendedor {mockFormalVendor.type}</p>
                <div className="flex items-center gap-2">
                  <FaStar className="text-yellow-400 text-sm" />
                  <span className="text-sm font-medium">{mockFormalVendor.rating}</span>
                  <span className="text-sm text-gray-500">({mockFormalVendor.reviews} reseñas)</span>
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <p className="text-gray-600 text-sm leading-relaxed">{mockFormalVendor.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-gray-400" />
              <span className="text-sm text-gray-600">{mockFormalVendor.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="p-4">
        <div className="max-w-md mx-auto">
          <div className="grid grid-cols-2 gap-4">
            {mockStats.map((stat, index) => (
              <div key={index} className="card text-center">
                <div className={`w-12 h-12 ${stat.color} rounded-lg mx-auto mb-2 flex items-center justify-center`}>
                  <stat.icon className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">{stat.value}</h3>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <span className="text-xs text-lokalo-600 font-medium">{stat.change}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="p-4">
        <div className="max-w-md mx-auto">
          <div className="flex bg-white rounded-lg p-1 mb-4">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'dashboard'
                  ? 'bg-lokalo-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'products'
                  ? 'bg-lokalo-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Productos
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'reports'
                  ? 'bg-lokalo-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Reportes
            </button>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      {activeTab === 'dashboard' && (
        <section className="p-4">
          <div className="max-w-md mx-auto space-y-4">
            <div className="card">
              <h3 className="font-semibold text-gray-800 mb-4">Estadísticas Avanzadas</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tasa de Conversión:</span>
                  <span className="font-medium">{mockFormalVendor.conversionRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Visitas Mensuales:</span>
                  <span className="font-medium">{mockFormalVendor.monthlyVisitors.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Productos Activos:</span>
                  <span className="font-medium">{mockFormalVendor.productsCount}</span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-semibold text-gray-800 mb-4">Publicidad</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Estado:</span>
                  <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-sm">Activa</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Presupuesto Mensual:</span>
                  <span className="font-medium">$500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Impresiones:</span>
                  <span className="font-medium">2,450</span>
                </div>
              </div>
              <button className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
                <FaAd />
                Gestionar Publicidad
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Products Content */}
      {activeTab === 'products' && (
        <section className="p-4">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Productos ({mockProducts.length})</h3>
              <button className="btn-primary flex items-center gap-2 py-2 px-4 text-sm">
                <FaBox />
                Agregar
              </button>
            </div>
            
            <div className="space-y-4">
              {mockProducts.map((product) => (
                <div key={product.id} className="card">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400">💊</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 mb-1">{product.name}</h4>
                      <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-lokalo-600">{product.price}</span>
                        <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Vendidos: {product.sold}</span>
                        <div className="flex gap-2">
                          <button className="text-lokalo-600 text-sm font-medium">Editar</button>
                          <button className="text-orange-600 text-sm font-medium">Promocionar</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reports Content */}
      {activeTab === 'reports' && (
        <section className="p-4">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Reportes Disponibles</h3>
              <button className="btn-primary flex items-center gap-2 py-2 px-4 text-sm">
                <FaDownload />
                Generar Nuevo
              </button>
            </div>
            
            <div className="space-y-4">
              {mockReports.map((report, index) => (
                <div key={index} className="card">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 mb-1">{report.name}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{report.date}</span>
                        <span>{report.size}</span>
                      </div>
                    </div>
                    <button className="btn-outline flex items-center gap-2 py-2 px-4 text-sm">
                      <FaDownload />
                      Descargar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sticky Note */}
      <div className="fixed bottom-4 right-4 bg-indigo-100 border-l-4 border-indigo-400 p-4 rounded-lg shadow-lg max-w-xs">
        <p className="text-sm text-indigo-800">
          <strong>🏢 Perfil de Vendedor Formal:</strong> Incluye estadísticas avanzadas, exportación de reportes, 
          gestión de publicidad y herramientas de análisis para vendedores establecidos.
        </p>
      </div>
    </div>
  )
} 