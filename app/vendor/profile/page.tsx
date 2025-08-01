'use client'
import { useState, useRef } from 'react'
import { FaArrowLeft, FaUser, FaStore, FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaCamera, FaSave, FaEdit, FaTimes, FaCog, FaBell, FaShieldAlt, FaSignOutAlt } from 'react-icons/fa'
import Link from 'next/link'
import ErrorBoundary from '../../components/ErrorBoundary'
import DarkModeToggle from '../../components/DarkModeToggle'
import InfoNote from '../../components/InfoNote'

interface VendorProfile {
  vendorName: string
  businessName: string
  phone: string
  whatsappNumber: string
  email: string
  businessType: 'informal' | 'formal'
  profilePhoto: File | null
  profilePhotoUrl: string | null
  address: string
  description: string
  businessHours: {
    monday: { open: string; close: string; closed: boolean }
    tuesday: { open: string; close: string; closed: boolean }
    wednesday: { open: string; close: string; closed: boolean }
    thursday: { open: string; close: string; closed: boolean }
    friday: { open: string; close: string; closed: boolean }
    saturday: { open: string; close: string; closed: boolean }
    sunday: { open: string; close: string; closed: boolean }
  }
  notifications: {
    newOrders: boolean
    lowStock: boolean
    customerMessages: boolean
    weeklyReports: boolean
  }
}

export default function VendorProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [profile, setProfile] = useState<VendorProfile>({
    vendorName: 'Doña María',
    businessName: 'Doña María Tacos',
    phone: '+52 55 1234 5678',
    whatsappNumber: '+52 55 1234 5678',
    email: 'maria@tacos.com',
    businessType: 'informal',
    profilePhoto: null,
    profilePhotoUrl: null,
    address: 'Av. Reforma 123, CDMX',
    description: 'Los mejores tacos de pastor de la ciudad. Más de 20 años de experiencia.',
    businessHours: {
      monday: { open: '08:00', close: '22:00', closed: false },
      tuesday: { open: '08:00', close: '22:00', closed: false },
      wednesday: { open: '08:00', close: '22:00', closed: false },
      thursday: { open: '08:00', close: '22:00', closed: false },
      friday: { open: '08:00', close: '23:00', closed: false },
      saturday: { open: '09:00', close: '23:00', closed: false },
      sunday: { open: '10:00', close: '21:00', closed: false }
    },
    notifications: {
      newOrders: true,
      lowStock: true,
      customerMessages: true,
      weeklyReports: false
    }
  })

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setProfile(prev => ({
        ...prev,
        profilePhoto: file,
        profilePhotoUrl: URL.createObjectURL(file)
      }))
    }
  }

  const handleRemovePhoto = () => {
    setProfile(prev => ({
      ...prev,
      profilePhoto: null,
      profilePhotoUrl: null
    }))
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    
    // Simular guardado
    setTimeout(() => {
      console.log('Perfil actualizado:', profile)
      alert('Perfil actualizado exitosamente')
      setIsEditing(false)
      setIsSaving(false)
    }, 1500)
  }

  const handleSignOut = () => {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      // Aquí se implementaría la lógica de cierre de sesión
      alert('Sesión cerrada')
      window.location.href = '/'
    }
  }

  const daysOfWeek = [
    { key: 'monday', label: 'Lunes' },
    { key: 'tuesday', label: 'Martes' },
    { key: 'wednesday', label: 'Miércoles' },
    { key: 'thursday', label: 'Jueves' },
    { key: 'friday', label: 'Viernes' },
    { key: 'saturday', label: 'Sábado' },
    { key: 'sunday', label: 'Domingo' }
  ]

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
                    Mi Perfil
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Configuración de tu cuenta
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {isEditing ? (
                  <>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 transform border border-gray-200 dark:border-gray-700 flex items-center gap-2"
                    >
                      <FaTimes />
                      Cancelar
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={isSaving}
                      className="bg-black dark:bg-white text-white dark:text-black font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2"
                    >
                      {isSaving ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Guardando...
                        </>
                      ) : (
                        <>
                          <FaSave />
                          Guardar
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-black dark:bg-white text-white dark:text-black font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2"
                  >
                    <FaEdit />
                    Editar
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Información Principal */}
            <div className="lg:col-span-2 space-y-6">
              {/* Información Básica */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Información Básica
                  </h2>
                </div>
                
                <div className="p-6 space-y-6">
                  {/* Foto de perfil */}
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      {profile.profilePhotoUrl ? (
                        <div className="relative">
                          <img
                            src={profile.profilePhotoUrl}
                            alt="Foto de perfil"
                            className="w-24 h-24 rounded-full object-cover border-4 border-gray-200 dark:border-gray-700"
                          />
                          {isEditing && (
                            <button
                              onClick={handleRemovePhoto}
                              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                            >
                              <FaTimes />
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center border-4 border-gray-200 dark:border-gray-700">
                          <FaUser className="text-gray-400 text-2xl" />
                        </div>
                      )}
                    </div>
                    
                    {isEditing && (
                      <div className="flex-1">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                          id="profile-photo"
                        />
                        <label
                          htmlFor="profile-photo"
                          className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 transform border border-gray-200 dark:border-gray-700 flex items-center gap-2 cursor-pointer text-sm"
                        >
                          <FaCamera />
                          {profile.profilePhotoUrl ? 'Cambiar Foto' : 'Subir Foto'}
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Campos de información */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Nombre del Vendedor
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.vendorName}
                          onChange={(e) => setProfile(prev => ({ ...prev, vendorName: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.vendorName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Nombre del Negocio
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.businessName}
                          onChange={(e) => setProfile(prev => ({ ...prev, businessName: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.businessName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Teléfono
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={profile.phone}
                          onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        WhatsApp
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={profile.whatsappNumber}
                          onChange={(e) => setProfile(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.whatsappNumber}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email
                      </label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Dirección
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.address}
                          onChange={(e) => setProfile(prev => ({ ...prev, address: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.address}</p>
                      )}
                    </div>
                  </div>

                  {/* Descripción */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Descripción del Negocio
                    </label>
                    {isEditing ? (
                      <textarea
                        value={profile.description}
                        onChange={(e) => setProfile(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 resize-none"
                      />
                    ) : (
                      <p className="text-gray-600 dark:text-gray-400">{profile.description}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Horarios de Trabajo */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Horarios de Trabajo
                  </h2>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    {daysOfWeek.map((day) => {
                      const dayData = profile.businessHours[day.key as keyof typeof profile.businessHours]
                      return (
                        <div key={day.key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                          <div className="flex items-center gap-4">
                            <span className="font-medium text-gray-900 dark:text-white w-20">
                              {day.label}
                            </span>
                            {isEditing ? (
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={!dayData.closed}
                                  onChange={(e) => setProfile(prev => ({
                                    ...prev,
                                    businessHours: {
                                      ...prev.businessHours,
                                      [day.key]: { ...dayData, closed: !e.target.checked }
                                    }
                                  }))}
                                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                />
                                <span className="text-sm text-gray-600 dark:text-gray-400">Abierto</span>
                              </div>
                            ) : (
                              <span className={`text-sm ${dayData.closed ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                                {dayData.closed ? 'Cerrado' : 'Abierto'}
                              </span>
                            )}
                          </div>
                          
                          {!dayData.closed && (
                            <div className="flex items-center gap-2">
                              {isEditing ? (
                                <>
                                  <input
                                    type="time"
                                    value={dayData.open}
                                    onChange={(e) => setProfile(prev => ({
                                      ...prev,
                                      businessHours: {
                                        ...prev.businessHours,
                                        [day.key]: { ...dayData, open: e.target.value }
                                      }
                                    }))}
                                    className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                  />
                                  <span className="text-gray-500">-</span>
                                  <input
                                    type="time"
                                    value={dayData.close}
                                    onChange={(e) => setProfile(prev => ({
                                      ...prev,
                                      businessHours: {
                                        ...prev.businessHours,
                                        [day.key]: { ...dayData, close: e.target.value }
                                      }
                                    }))}
                                    className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                  />
                                </>
                              ) : (
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {dayData.open} - {dayData.close}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Notificaciones */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <FaBell />
                    Notificaciones
                  </h2>
                </div>
                
                <div className="p-6 space-y-4">
                  {Object.entries(profile.notifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {key === 'newOrders' && 'Nuevos pedidos'}
                        {key === 'lowStock' && 'Stock bajo'}
                        {key === 'customerMessages' && 'Mensajes de clientes'}
                        {key === 'weeklyReports' && 'Reportes semanales'}
                      </span>
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={(e) => setProfile(prev => ({
                          ...prev,
                          notifications: {
                            ...prev.notifications,
                            [key]: e.target.checked
                          }
                        }))}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Acciones */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <FaCog />
                    Acciones
                  </h2>
                </div>
                
                <div className="p-6 space-y-4">
                  <button className="w-full flex items-center gap-3 p-4 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors">
                    <FaShieldAlt />
                    <div>
                      <p className="font-medium">Privacidad</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Configurar privacidad</p>
                    </div>
                  </button>
                  
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-3 p-4 text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                  >
                    <FaSignOutAlt />
                    <div>
                      <p className="font-medium">Cerrar Sesión</p>
                      <p className="text-sm text-red-500 dark:text-red-400">Salir de la aplicación</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Info Note */}
        <InfoNote
          id="vendor-profile-info"
          title="👤 Perfil del Vendedor"
        >
          • Mantén tu información actualizada<br/>
          • Configura tus horarios de trabajo<br/>
          • Gestiona tus notificaciones<br/>
          • Asegura tu privacidad
        </InfoNote>
      </div>
    </ErrorBoundary>
  )
} 