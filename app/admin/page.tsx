'use client'

import { useState } from 'react'
import { FaUsers, FaExclamationTriangle, FaDollarSign, FaChartBar, FaSearch, FaFilter, FaEye, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa'

const mockUsers = [
  { id: 1, name: 'Doña María', type: 'informal', status: 'active', products: 8, sales: 2840, phone: '+52 55 1234 5678' },
  { id: 2, name: 'Farmacia Central', type: 'formal', status: 'active', products: 45, sales: 15420, phone: '+52 55 9876 5432' },
  { id: 3, name: 'Moda Express', type: 'informal', status: 'pending', products: 12, sales: 890, phone: '+52 55 5555 1234' },
  { id: 4, name: 'Abarrotes Central', type: 'formal', status: 'suspended', products: 23, sales: 5670, phone: '+52 55 7777 8888' }
]

const mockReportedProducts = [
  { id: 1, name: 'Producto Falso', vendor: 'Vendedor X', reason: 'Producto no original', status: 'pending', date: '2024-01-15' },
  { id: 2, name: 'Comida en Mal Estado', vendor: 'Restaurante Y', reason: 'Calidad deficiente', status: 'resolved', date: '2024-01-10' },
  { id: 3, name: 'Precio Incorrecto', vendor: 'Tienda Z', reason: 'Precio no coincide', status: 'investigating', date: '2024-01-12' }
]

const mockDebts = [
  { id: 1, vendor: 'Doña María', amount: 150.00, dueDate: '2024-02-01', status: 'pending' },
  { id: 2, vendor: 'Farmacia Central', amount: 320.00, dueDate: '2024-01-25', status: 'overdue' },
  { id: 3, vendor: 'Moda Express', amount: 85.00, dueDate: '2024-02-15', status: 'pending' }
]

const mockStats = [
  { title: 'Usuarios Activos', value: '1,247', change: '+12%', icon: FaUsers, color: 'bg-lokalo-500' },
  { title: 'Productos Reportados', value: '23', change: '-5%', icon: FaExclamationTriangle, color: 'bg-red-500' },
  { title: 'Deudas Pendientes', value: '$2,450', change: '+8%', icon: FaDollarSign, color: 'bg-orange-500' },
  { title: 'Ventas Totales', value: '$45,680', change: '+15%', icon: FaChartBar, color: 'bg-blue-500' }
]

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Panel de Administración</h1>
              <p className="text-gray-600">Gestión de usuarios, productos y finanzas</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lokalo-500 focus:border-transparent"
                />
              </div>
              <button className="btn-primary">Exportar Reporte</button>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <section className="p-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockStats.map((stat, index) => (
              <div key={index} className="card">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <stat.icon className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <span className="text-xs text-lokalo-600 font-medium">{stat.change}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex bg-white rounded-lg p-1 mb-6">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 py-3 px-6 rounded-md font-medium transition-colors ${
                activeTab === 'dashboard'
                  ? 'bg-lokalo-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex-1 py-3 px-6 rounded-md font-medium transition-colors ${
                activeTab === 'users'
                  ? 'bg-lokalo-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Gestión de Usuarios
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex-1 py-3 px-6 rounded-md font-medium transition-colors ${
                activeTab === 'reports'
                  ? 'bg-lokalo-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Productos Reportados
            </button>
            <button
              onClick={() => setActiveTab('debts')}
              className={`flex-1 py-3 px-6 rounded-md font-medium transition-colors ${
                activeTab === 'debts'
                  ? 'bg-lokalo-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Control de Deudas
            </button>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      {activeTab === 'dashboard' && (
        <section className="p-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Actividad Reciente</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">Nuevo vendedor registrado</p>
                      <p className="text-sm text-gray-600">Moda Express - hace 2 horas</p>
                    </div>
                    <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">Nuevo</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">Producto reportado</p>
                      <p className="text-sm text-gray-600">Comida en mal estado - hace 4 horas</p>
                    </div>
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs">Urgente</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">Pago de comisión</p>
                      <p className="text-sm text-gray-600">Doña María - $150 - hace 1 día</p>
                    </div>
                    <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">Completado</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Métricas Clave</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tasa de Conversión</span>
                    <span className="font-semibold">8.5%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-lokalo-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Satisfacción del Cliente</span>
                    <span className="font-semibold">4.7/5</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tiempo de Respuesta</span>
                    <span className="font-semibold">2.3 min</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Users Management */}
      {activeTab === 'users' && (
        <section className="p-6">
          <div className="max-w-6xl mx-auto">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Gestión de Usuarios</h3>
                <button className="btn-primary">Agregar Usuario</button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Usuario</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Tipo</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Estado</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Productos</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Ventas</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map((user) => (
                      <tr key={user.id} className="border-b border-gray-100">
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-800">{user.name}</p>
                            <p className="text-sm text-gray-600">{user.phone}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.type === 'formal' 
                              ? 'bg-blue-100 text-blue-600' 
                              : 'bg-orange-100 text-orange-600'
                          }`}>
                            {user.type}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.status === 'active' 
                              ? 'bg-green-100 text-green-600'
                              : user.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-600'
                              : 'bg-red-100 text-red-600'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-800">{user.products}</td>
                        <td className="py-3 px-4 text-gray-800">${user.sales.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button className="p-1 text-lokalo-600 hover:text-lokalo-700">
                              <FaEye />
                            </button>
                            <button className="p-1 text-blue-600 hover:text-blue-700">
                              <FaEdit />
                            </button>
                            <button className="p-1 text-red-600 hover:text-red-700">
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Reported Products */}
      {activeTab === 'reports' && (
        <section className="p-6">
          <div className="max-w-6xl mx-auto">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Productos Reportados</h3>
                <button className="btn-outline">Ver Todos</button>
              </div>
              
              <div className="space-y-4">
                {mockReportedProducts.map((product) => (
                  <div key={product.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">{product.name}</h4>
                        <p className="text-sm text-gray-600">Vendedor: {product.vendor}</p>
                        <p className="text-sm text-gray-600">Motivo: {product.reason}</p>
                        <p className="text-sm text-gray-500">Reportado el {product.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          product.status === 'pending' 
                            ? 'bg-yellow-100 text-yellow-600'
                            : product.status === 'resolved'
                            ? 'bg-green-100 text-green-600'
                            : 'bg-blue-100 text-blue-600'
                        }`}>
                          {product.status}
                        </span>
                        <button className="btn-primary text-sm py-1 px-3">
                          <FaCheck className="mr-1" />
                          Resolver
                        </button>
                        <button className="btn-outline text-sm py-1 px-3">
                          <FaTimes className="mr-1" />
                          Rechazar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Debt Control */}
      {activeTab === 'debts' && (
        <section className="p-6">
          <div className="max-w-6xl mx-auto">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Control de Deudas</h3>
                <button className="btn-primary">Generar Recordatorios</button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Vendedor</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Monto</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Fecha de Vencimiento</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Estado</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockDebts.map((debt) => (
                      <tr key={debt.id} className="border-b border-gray-100">
                        <td className="py-3 px-4 font-medium text-gray-800">{debt.vendor}</td>
                        <td className="py-3 px-4 text-gray-800">${debt.amount}</td>
                        <td className="py-3 px-4 text-gray-800">{debt.dueDate}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            debt.status === 'pending' 
                              ? 'bg-yellow-100 text-yellow-600'
                              : 'bg-red-100 text-red-600'
                          }`}>
                            {debt.status === 'pending' ? 'Pendiente' : 'Vencido'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button className="btn-primary text-sm py-1 px-3">
                              Recordar
                            </button>
                            <button className="btn-outline text-sm py-1 px-3">
                              Ver Detalles
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Sticky Note */}
      <div className="fixed bottom-4 right-4 bg-red-100 border-l-4 border-red-400 p-4 rounded-lg shadow-lg max-w-xs">
        <p className="text-sm text-red-800">
          <strong>⚙️ Panel de Administración:</strong> Vista web para administradores con gestión de usuarios, 
          productos reportados y control de deudas. Solo accesible para personal autorizado.
        </p>
      </div>
    </div>
  )
} 