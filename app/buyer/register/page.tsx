'use client'
import { useState, useRef } from 'react'
import { FaUser, FaPhone, FaCamera, FaArrowLeft, FaCheck, FaTimes, FaEnvelope } from 'react-icons/fa'
import Link from 'next/link'
import ErrorBoundary from '../../components/ErrorBoundary'
import DarkModeToggle from '../../components/DarkModeToggle'
import InfoNote from '../../components/InfoNote'

interface BuyerRegistration {
  name: string
  phone: string
  email: string
  profilePhoto: File | null
  profilePhotoUrl: string | null
}

export default function BuyerRegisterPage() {
  const [registration, setRegistration] = useState<BuyerRegistration>({
    name: '',
    phone: '',
    email: '',
    profilePhoto: null,
    profilePhotoUrl: null
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setRegistration(prev => ({
        ...prev,
        profilePhoto: file,
        profilePhotoUrl: URL.createObjectURL(file)
      }))
    }
  }

  const handleRemovePhoto = () => {
    setRegistration(prev => ({
      ...prev,
      profilePhoto: null,
      profilePhotoUrl: null
    }))
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!registration.name || !registration.phone) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }
    
    setIsSubmitting(true)
    
    // Simular envío de datos
    setTimeout(() => {
      console.log('Registro de comprador completado:', registration)
      alert('¡Registro exitoso! Ya puedes explorar productos.')
      setIsSubmitting(false)
      
      // Redirigir a la página de búsqueda después del registro
      setTimeout(() => {
        window.location.href = '/search'
      }, 1500)
    }, 1500)
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <DarkModeToggle />
        
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                <FaArrowLeft className="text-xl" />
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  Registro de Comprador
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Crea tu perfil para una mejor experiencia
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700 space-y-6">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto">
                  <FaUser className="text-white dark:text-black text-3xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Información Personal
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Completa tu perfil para conectar mejor con vendedores
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Profile Photo */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Foto de Perfil
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      {registration.profilePhotoUrl ? (
                        <div className="relative">
                          <img
                            src={registration.profilePhotoUrl}
                            alt="Foto de perfil"
                            className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700"
                          />
                          <button
                            type="button"
                            onClick={handleRemovePhoto}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                          >
                            <FaTimes />
                          </button>
                        </div>
                      ) : (
                        <div className="w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600">
                          <FaCamera className="text-gray-400 text-xl" />
                        </div>
                      )}
                    </div>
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
                        className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 transform border border-gray-200 dark:border-gray-700 flex items-center gap-2 cursor-pointer"
                      >
                        <FaCamera />
                        {registration.profilePhotoUrl ? 'Cambiar Foto' : 'Subir Foto'}
                      </label>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        JPG, PNG o GIF. Máximo 5MB.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Nombre Completo *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={registration.name}
                      onChange={(e) => setRegistration(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-4 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 font-medium pl-10"
                      placeholder="Ej: María González"
                      required
                    />
                    <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Número de Teléfono *
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={registration.phone}
                      onChange={(e) => setRegistration(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-4 py-4 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 font-medium pl-10"
                      placeholder="+52 55 1234 5678"
                      required
                    />
                    <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Para conectar con vendedores por WhatsApp
                  </p>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Correo Electrónico
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={registration.email}
                      onChange={(e) => setRegistration(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-4 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 font-medium pl-10"
                      placeholder="tu@email.com"
                    />
                    <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Para notificaciones y futuras funciones
                  </p>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4">
                  <Link
                    href="/search"
                    className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 transform border border-gray-200 dark:border-gray-700 flex items-center gap-2 flex-1 justify-center"
                  >
                    <FaArrowLeft />
                    Explorar sin Registro
                  </Link>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-black dark:bg-white text-white dark:text-black font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2 flex-1 justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Registrando...
                      </>
                    ) : (
                      <>
                        <FaCheck />
                        Completar Registro
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>

        {/* Info Note */}
        <InfoNote 
          id="buyer-register-info"
          title="👤 Registro de Comprador"
        >
          • Información básica para conectar con vendedores<br/>
          • Foto de perfil opcional para personalización<br/>
          • Número de teléfono para contacto directo<br/>
          • Puedes explorar sin registro también
        </InfoNote>
      </div>
    </ErrorBoundary>
  )
} 