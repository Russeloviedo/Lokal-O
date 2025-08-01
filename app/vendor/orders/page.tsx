'use client'
import { useState } from 'react'
import { FaArrowLeft, FaCheck, FaTimes, FaPhone, FaWhatsapp, FaMapMarkerAlt, FaClock, FaUser, FaBox, FaDollarSign } from 'react-icons/fa'
import Link from 'next/link'
import ErrorBoundary from '../../components/ErrorBoundary'
import DarkModeToggle from '../../components/DarkModeToggle'
import InfoNote from '../../components/InfoNote'

interface Order {
  id: string
  customerName: string
  customerPhone: string
  products: Array<{
    id: string
    name: string
    quantity: number
    price: number
  }>
  total: number
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
  orderTime: string
  estimatedTime?: string
  address?: string
  notes?: string
}

export default function VendorOrdersPage() {
  const [orders] = useState<Order[]>([
    {
      id: 'ORD-001',
      customerName: 'Juan Pérez',
      customerPhone: '+52 55 1234 5678',
      products: [
        { id: '1', name: 'Tacos de Pastor', quantity: 3, price: 25.00 },
        { id: '2', name: 'Refresco Cola', quantity: 2, price: 15.00 }
      ],
      total: 105.00,
      status: 'pending',
      orderTime: '14:30',
      notes: 'Sin cebolla por favor'
    },
    {
      id: 'ORD-002',
      customerName: 'María García',
      customerPhone: '+52 55 9876 5432',
      products: [
        { id: '1', name: 'Tacos de Pastor', quantity: 2, price: 25.00 },
        { id: '3', name: 'Quesadilla de Queso', quantity: 1, price: 30.00 }
      ],
      total: 80.00,
      status: 'confirmed',
      orderTime: '14:15',
      estimatedTime: '15:00'
    },
    {
      id: 'ORD-003',
      customerName: 'Carlos López',
      customerPhone: '+52 55 5555 1234',
      products: [
        { id: '1', name: 'Tacos de Pastor', quantity: 5, price: 25.00 }
      ],
      total: 125.00,
      status: 'ready',
      orderTime: '13:45',
      address: 'Av. Reforma 456, CDMX'
    }
  ])

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'confirmed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
      case 'preparing': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'ready': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'delivered': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusLabel = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'Pendiente'
      case 'confirmed': return 'Confirmado'
      case 'preparing': return 'Preparando'
      case 'ready': return 'Listo'
      case 'delivered': return 'Entregado'
      case 'cancelled': return 'Cancelado'
      default: return 'Desconocido'
    }
  }

  const handleStatusUpdate = (orderId: string, newStatus: Order['status']) => {
    console.log(`Actualizando pedido ${orderId} a estado: ${newStatus}`)
    // Aquí se implementaría la lógica real de actualización
    alert(`Pedido ${orderId} actualizado a: ${getStatusLabel(newStatus)}`)
  }

  const handleContactCustomer = (phone: string, method: 'call' | 'whatsapp') => {
    if (method === 'call') {
      window.open(`tel:${phone}`)
    } else {
      window.open(`https://wa.me/${phone.replace(/\D/g, '')}`)
    }
  }

  const pendingOrders = orders.filter(order => ['pending', 'confirmed', 'preparing'].includes(order.status))
  const completedOrders = orders.filter(order => ['ready', 'delivered', 'cancelled'].includes(order.status))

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
                    Mis Pedidos
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {pendingOrders.length} pedidos activos
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Total: ${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-8">
            {/* Pedidos Activos */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Pedidos Activos ({pendingOrders.length})
                </h2>
              </div>
              
              <div className="p-6">
                {pendingOrders.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FaBox className="text-gray-400 text-2xl" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      No hay pedidos activos
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Los nuevos pedidos aparecerán aquí
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingOrders.map((order) => (
                      <div key={order.id} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600">
                        {/* Header del pedido */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                              <FaUser className="text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900 dark:text-white">
                                {order.customerName}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                Pedido #{order.id} • {order.orderTime}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                              {getStatusLabel(order.status)}
                            </span>
                          </div>
                        </div>

                        {/* Productos */}
                        <div className="space-y-2 mb-4">
                          {order.products.map((product) => (
                            <div key={product.id} className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                  {product.quantity}x
                                </span>
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {product.name}
                                </span>
                              </div>
                              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                ${(product.price * product.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                          <div className="border-t border-gray-200 dark:border-gray-600 pt-2 mt-2">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-gray-900 dark:text-white">Total</span>
                              <span className="font-bold text-lg text-gray-900 dark:text-white">
                                ${order.total.toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Notas */}
                        {order.notes && (
                          <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                            <p className="text-sm text-yellow-800 dark:text-yellow-200">
                              <strong>Nota:</strong> {order.notes}
                            </p>
                          </div>
                        )}

                        {/* Acciones */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleContactCustomer(order.customerPhone, 'call')}
                              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                            >
                              <FaPhone />
                              Llamar
                            </button>
                            <button
                              onClick={() => handleContactCustomer(order.customerPhone, 'whatsapp')}
                              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                            >
                              <FaWhatsapp />
                              WhatsApp
                            </button>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            {order.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleStatusUpdate(order.id, 'confirmed')}
                                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                                >
                                  <FaCheck />
                                  Confirmar
                                </button>
                                <button
                                  onClick={() => handleStatusUpdate(order.id, 'cancelled')}
                                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                                >
                                  <FaTimes />
                                  Cancelar
                                </button>
                              </>
                            )}
                            {order.status === 'confirmed' && (
                              <button
                                onClick={() => handleStatusUpdate(order.id, 'preparing')}
                                className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
                              >
                                <FaBox />
                                Preparar
                              </button>
                            )}
                            {order.status === 'preparing' && (
                              <button
                                onClick={() => handleStatusUpdate(order.id, 'ready')}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                              >
                                <FaCheck />
                                Listo
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Pedidos Completados */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Pedidos Completados ({completedOrders.length})
                </h2>
              </div>
              
              <div className="p-6">
                {completedOrders.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-600 dark:text-gray-400">
                      No hay pedidos completados aún
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {completedOrders.map((order) => (
                      <div key={order.id} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 border border-gray-200 dark:border-gray-600">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {order.customerName}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Pedido #{order.id} • {order.orderTime}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                              {getStatusLabel(order.status)}
                            </span>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              ${order.total.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Info Note */}
        <InfoNote
          id="vendor-orders-info"
          title="📦 Gestión de Pedidos"
        >
          • Confirma pedidos rápidamente<br/>
          • Contacta a clientes por teléfono o WhatsApp<br/>
          • Actualiza el estado del pedido<br/>
          • Mantén informados a tus clientes
        </InfoNote>
      </div>
    </ErrorBoundary>
  )
} 