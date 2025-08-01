'use client'

import { useState } from 'react'
import { FaArrowLeft, FaWhatsapp, FaStar, FaMapMarkerAlt, FaPlus, FaChartLine, FaDollarSign, FaBox } from 'react-icons/fa'
import Link from 'next/link'

const mockVendor = {
  name: 'Doña María',
  type: 'informal',
  rating: 4.8,
  reviews: 127,
  location: 'Mercado Central, Stand 15',
  phone: '+52 55 1234 5678',
  description: 'Especialista en comida tradicional mexicana. Más de 20 años de experiencia preparando tacos y antojitos.',
  avatar: '👩‍🍳',
  commission: 150.00,
  totalSales: 2840.00,
  productsCount: 8
}

const mockProducts = [
  {
    id: 1,
    name: 'Tacos de Pastor',
    price: '$25',
    stock: 15,
    sold: 127,
    image: '/api/placeholder/100/100'
  },
  {
    id: 2,
    name: 'Quesadillas de Queso',
    price: '$20',
    stock: 8,
    sold: 89,
    image: '/api/placeholder/100/100'
  },
  {
    id: 3,
    name: 'Tortas Ahogadas',
    price: '$35',
    stock: 12,
    sold: 156,
    image: '/api/placeholder/100/100'
  },
  {
    id: 4,
    name: 'Aguas Frescas',
    price: '$15',
    stock: 25,
    sold: 203,
    image: '/api/placeholder/100/100'
  }
]

const mockSalesHistory = [
  { date: 'Hoy', sales: 450.00, orders: 12 },
  { date: 'Ayer', sales: 380.00, orders: 10 },
  { date: 'Hace 2 días', sales: 520.00, orders: 15 },
  { date: 'Esta semana', sales: 2840.00, orders: 78 }
]

export default function VendorProfilePage({ params }: { params: { name: string } }) {
  const [activeTab, setActiveTab] = useState('products')

  const handleWhatsAppContact = () => {
    const message = `Hola ${mockVendor.name}! Vi tus productos en Lokal'O y me interesa hacer un pedido.`
    const whatsappUrl = `https://wa.me/${mockVendor.phone}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/search" className="text-lokalo-600">
              <FaArrowLeft />
            </Link>
            <h1 className="text-xl font-semibold text-gray-800">Perfil del Vendedor</h1>
          </div>
        </div>
      </header>

      {/* Vendor Info */}
      <section className="p-4">
        <div className="max-w-md mx-auto">
          <div className="card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 bg-lokalo-100 rounded-full flex items-center justify-center">
                <span className="text-lokalo-600 text-3xl">{mockVendor.avatar}</span>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800">{mockVendor.name}</h2>
                <p className="text-sm text-gray-600 mb-1">Vendedor {mockVendor.type}</p>
                <div className="flex items-center gap-2">
                  <FaStar className="text-yellow-400 text-sm" />
                  <span className="text-sm font-medium">{mockVendor.rating}</span>
                  <span className="text-sm text-gray-500">({mockVendor.reviews} reseñas)</span>
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <p className="text-gray-600 text-sm leading-relaxed">{mockVendor.description}</p>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <FaMapMarkerAlt className="text-gray-400" />
              <span className="text-sm text-gray-600">{mockVendor.location}</span>
            </div>

            <button
              onClick={handleWhatsAppContact}
              className="btn-secondary w-full flex items-center justify-center gap-2"
            >
              <FaWhatsapp />
              Contactar por WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="p-4">
        <div className="max-w-md mx-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="card text-center">
              <div className="w-12 h-12 bg-lokalo-100 rounded-lg mx-auto mb-2 flex items-center justify-center">
                <FaDollarSign className="text-lokalo-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-800">${mockVendor.totalSales}</h3>
              <p className="text-sm text-gray-600">Ventas Totales</p>
            </div>
            
            <div className="card text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg mx-auto mb-2 flex items-center justify-center">
                <FaBox className="text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-800">{mockVendor.productsCount}</h3>
              <p className="text-sm text-gray-600">Productos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="p-4">
        <div className="max-w-md mx-auto">
          <div className="flex bg-white rounded-lg p-1 mb-4">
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
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'history'
                  ? 'bg-lokalo-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Historial
            </button>
          </div>
        </div>
      </section>

      {/* Content based on active tab */}
      {activeTab === 'products' && (
        <section className="p-4">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Productos ({mockProducts.length})</h3>
              <button className="btn-primary flex items-center gap-2 py-2 px-4 text-sm">
                <FaPlus />
                Agregar
              </button>
            </div>
            
            <div className="space-y-4">
              {mockProducts.map((product) => (
                <div key={product.id} className="card">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400">🍽️</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 mb-1">{product.name}</h4>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-lokalo-600">{product.price}</span>
                        <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Vendidos: {product.sold}</span>
                        <button className="text-lokalo-600 text-sm font-medium">Editar</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'history' && (
        <section className="p-4">
          <div className="max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Historial de Ventas</h3>
            
            <div className="space-y-4">
              {mockSalesHistory.map((item, index) => (
                <div key={index} className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-800">{item.date}</h4>
                      <p className="text-sm text-gray-600">{item.orders} pedidos</p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-lokalo-600">${item.sales}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Commission Section */}
      <section className="p-4 pb-8">
        <div className="max-w-md mx-auto">
          <div className="card bg-orange-50 border-orange-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-800">Comisión Pendiente</h3>
                <p className="text-sm text-gray-600">Pago por uso de la plataforma</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-orange-600">${mockVendor.commission}</span>
              </div>
            </div>
            <button className="btn-secondary w-full">
              Pagar Comisión
            </button>
          </div>
        </div>
      </section>

      {/* Sticky Note */}
      <div className="fixed bottom-4 right-4 bg-purple-100 border-l-4 border-purple-400 p-4 rounded-lg shadow-lg max-w-xs">
        <p className="text-sm text-purple-800">
          <strong>👤 Perfil de Vendedor Informal:</strong> Muestra productos, stock, historial de ventas 
          y módulo de comisión pendiente. Los vendedores pueden gestionar su inventario básico.
        </p>
      </div>
    </div>
  )
} 