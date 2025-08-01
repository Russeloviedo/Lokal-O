'use client'
import { useState, useRef } from 'react'
import { FaStore, FaMapMarkerAlt, FaUser, FaPhone, FaEnvelope, FaArrowLeft, FaCheck, FaTimes, FaCamera, FaWhatsapp, FaBox } from 'react-icons/fa'
import Link from 'next/link'
import ErrorBoundary from '../../components/ErrorBoundary'
import DarkModeToggle from '../../components/DarkModeToggle'
import LocationPicker from '../../components/LocationPicker'
import InfoNote from '../../components/InfoNote'

interface VendorRegistration {
  vendorName: string
  businessName: string
  phone: string
  whatsappNumber: string
  email: string
  businessType: 'informal' | 'formal'
  profilePhoto: File | null
  profilePhotoUrl: string | null
  location: { lat: number; lng: number; address: string } | null
}

export default function VendorRegisterPage() {
  const [step, setStep] = useState<'inventory' | 'info' | 'location'>('inventory')
  const [registration, setRegistration] = useState<VendorRegistration>({
    vendorName: '',
    businessName: '',
    phone: '',
    whatsappNumber: '',
    email: '',
    businessType: 'informal',
    profilePhoto: null,
    profilePhotoUrl: null,
    location: null
  })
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

  const handleInventoryComplete = () => {
    setStep('info')
  }

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!registration.vendorName || !registration.businessName || !registration.phone || !registration.whatsappNumber) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }
    
    setStep('location')
  }

  const handleLocationSelect = (location: { lat: number; lng: number; address: string }) => {
    setRegistration(prev => ({
      ...prev,
      location
    }))
  }

  const handleFinalSubmit = () => {
    if (!registration.location) {
      alert('Por favor selecciona una ubicación')
      return
    }
    
    console.log('Registro completado:', registration)
    alert('¡Registro exitoso! Ahora puedes configurar tu inventario o ir directamente a tu dashboard.')
    
    // Redirigir al inventario después del registro completo
    setTimeout(() => {
      window.location.href = '/vendor/inventory'
    }, 1500)
  }

  // Si estamos en el paso de inventario, redirigir al inventario
  if (step === 'inventory') {
    return (
      <ErrorBoundary>
        <div className="min-h-screen gradient-primary">
          <DarkModeToggle />
          
          {/* Header */}
          <header className="nav-header">
            <div className="container-responsive py-4">
              <div className="flex items-center gap-4">
                <Link href="/" className="flex items-center gap-2 text-white hover:text-green-200 transition-colors">
                  <FaArrowLeft />
                  <span className="font-semibold">Volver</span>
                </Link>
                <div className="flex-1 text-center">
                  <h1 className="text-xl font-bold text-white">Registro de Vendedor</h1>
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="container-responsive py-8">
            <div className="max-w-md mx-auto">
              <div className="card-elevated p-8 text-center">
                <div className="mb-6">
                  <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaBox className="text-3xl text-green-600 dark:text-green-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Configura tu Inventario
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Primero, agrega tus productos con fotos, precios y descripciones
                  </p>
                </div>

                <InfoNote 
                  title="¿Por qué empezar con el inventario?"
                  id="inventory-first"
                >
                  Configurar tu inventario primero te permite tener todo listo antes de completar tu perfil. Así podrás recibir pedidos inmediatamente después del registro.
                </InfoNote>

                <div className="mt-8 space-y-4">
                  <button
                    onClick={() => window.location.href = '/vendor/inventory'}
                    className="btn-primary w-full py-4 text-lg font-semibold"
                  >
                    <FaBox className="mr-2" />
                    Configurar Inventario
                  </button>
                  
                  <button
                    onClick={() => setStep('info')}
                    className="btn-outline w-full py-4 text-lg"
                  >
                    Completar Registro Primero
                  </button>
                </div>

                <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">
                  <p>Puedes completar tu perfil después de configurar el inventario</p>
                </div>
              </div>
            </div>
          </div>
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
              <button 
                onClick={() => setStep('inventory')}
                className="flex items-center gap-2 text-white hover:text-green-200 transition-colors"
              >
                <FaArrowLeft />
                <span className="font-semibold">Volver</span>
              </button>
              <div className="flex-1 text-center">
                <h1 className="text-xl font-bold text-white">Registro de Vendedor</h1>
              </div>
            </div>
          </div>
        </header>

        {/* Progress Bar */}
        <div className="container-responsive py-4">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div className={`flex items-center gap-2 ${step === 'info' ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step === 'info' ? 'bg-green-600 dark:bg-green-400 text-white' : 'bg-gray-200 dark:bg-gray-700'
                }`}>
                  <FaUser className="text-sm" />
                </div>
                <span className="text-sm font-medium">Información</span>
              </div>
              <div className={`flex-1 h-1 mx-2 ${
                step === 'location' ? 'bg-green-600 dark:bg-green-400' : 'bg-gray-200 dark:bg-gray-700'
              }`}></div>
              <div className={`flex items-center gap-2 ${step === 'location' ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step === 'location' ? 'bg-green-600 dark:bg-green-400 text-white' : 'bg-gray-200 dark:bg-gray-700'
                }`}>
                  <FaMapMarkerAlt className="text-sm" />
                </div>
                <span className="text-sm font-medium">Ubicación</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container-responsive py-8">
          <div className="max-w-md mx-auto">
            {step === 'info' && (
              <div className="card-elevated p-6">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Información del Negocio
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Completa los datos de tu negocio
                  </p>
                </div>

                <form onSubmit={handleInfoSubmit} className="space-y-6">
                  {/* Business Type Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Tipo de Negocio
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setRegistration(prev => ({ ...prev, businessType: 'informal' }))}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          registration.businessType === 'informal'
                            ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                            : 'border-gray-200 dark:border-gray-600 hover:border-green-300'
                        }`}
                      >
                        <div className="text-center">
                          <FaStore className="text-2xl mx-auto mb-2 text-green-600 dark:text-green-400" />
                          <span className="font-medium text-gray-900 dark:text-white">Informal</span>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Mercado, calle, etc.
                          </p>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRegistration(prev => ({ ...prev, businessType: 'formal' }))}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          registration.businessType === 'formal'
                            ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                            : 'border-gray-200 dark:border-gray-600 hover:border-green-300'
                        }`}
                      >
                        <div className="text-center">
                          <FaStore className="text-2xl mx-auto mb-2 text-green-600 dark:text-green-400" />
                          <span className="font-medium text-gray-900 dark:text-white">Formal</span>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Tienda, farmacia, etc.
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Business Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nombre del Negocio *
                    </label>
                    <input
                      type="text"
                      value={registration.businessName}
                      onChange={(e) => setRegistration(prev => ({ ...prev, businessName: e.target.value }))}
                      className="input-field"
                      placeholder="Ej: Mi Tienda, Mi Puesto"
                      required
                    />
                  </div>

                  {/* Vendor Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nombre del Vendedor *
                    </label>
                    <input
                      type="text"
                      value={registration.vendorName}
                      onChange={(e) => setRegistration(prev => ({ ...prev, vendorName: e.target.value }))}
                      className="input-field"
                      placeholder="Tu nombre completo"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Número de Teléfono *
                    </label>
                    <input
                      type="tel"
                      value={registration.phone}
                      onChange={(e) => setRegistration(prev => ({ ...prev, phone: e.target.value }))}
                      className="input-field"
                      placeholder="+1234567890"
                      required
                    />
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Número de WhatsApp *
                    </label>
                    <input
                      type="tel"
                      value={registration.whatsappNumber}
                      onChange={(e) => setRegistration(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                      className="input-field"
                      placeholder="+1234567890"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      value={registration.email}
                      onChange={(e) => setRegistration(prev => ({ ...prev, email: e.target.value }))}
                      className="input-field"
                      placeholder="tu@email.com"
                    />
                  </div>

                  {/* Profile Photo */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Foto de Perfil
                    </label>
                    <div className="space-y-3">
                      {registration.profilePhotoUrl ? (
                        <div className="relative">
                          <img
                            src={registration.profilePhotoUrl}
                            alt="Foto de perfil"
                            className="w-24 h-24 rounded-lg object-cover mx-auto"
                          />
                          <button
                            type="button"
                            onClick={handleRemovePhoto}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                          >
                            <FaTimes className="text-xs" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="w-24 h-24 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex flex-col items-center justify-center mx-auto hover:border-green-500 transition-colors"
                        >
                          <FaCamera className="text-2xl text-gray-400 mb-1" />
                          <span className="text-xs text-gray-500">Foto</span>
                        </button>
                      )}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full py-3">
                    Continuar
                  </button>
                </form>
              </div>
            )}

            {step === 'location' && (
              <div className="card-elevated p-6">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Ubicación del Negocio
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Selecciona la ubicación donde atiendes a tus clientes
                  </p>
                </div>

                <InfoNote 
                  title="Ubicación importante"
                  id="location-important"
                >
                  Los clientes podrán encontrarte en el mapa usando esta ubicación. Asegúrate de seleccionar el punto exacto donde atiendes.
                </InfoNote>

                <div className="mt-6">
                  <LocationPicker
                    onLocationSelect={handleLocationSelect}
                    initialLocation={registration.location}
                  />
                </div>

                {registration.location && (
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                      <FaCheck className="text-lg" />
                      <span className="font-medium">Ubicación seleccionada</span>
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                      {registration.location.address}
                    </p>
                  </div>
                )}

                <div className="mt-6 space-y-3">
                  <button
                    onClick={handleFinalSubmit}
                    disabled={!registration.location}
                    className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Completar Registro
                  </button>
                  
                  <button
                    onClick={() => setStep('info')}
                    className="btn-outline w-full py-3"
                  >
                    Volver
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </ErrorBoundary>
  )
} 