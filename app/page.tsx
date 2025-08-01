'use client'

import { useState, useEffect } from 'react'
import { FaStore, FaUser, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa'
import Link from 'next/link'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorBoundary from '../components/ErrorBoundary'
import DarkModeToggle from '../components/DarkModeToggle'
import InfoNote from '../components/InfoNote'
import Logo from '../components/Logo'

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simular carga inicial
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen gradient-primary flex items-center justify-center">
        <LoadingSpinner size="lg" text="Conectando con el comercio local..." />
      </div>
    )
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen gradient-primary">
        <DarkModeToggle />
        
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="container-responsive pt-8 pb-12">
            <div className="text-center space-y-12">
              {/* Logo y Branding */}
              <div className="space-y-6">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-4">
                  <Logo size="lg" showText={false} />
                </div>
                <div>
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-4">
                    Lokal'O
                  </h1>
                  <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 font-medium">
                    Conectando el comercio local
                  </p>
                </div>
              </div>

              {/* Role Selection Cards */}
              <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  {/* Vendedor Card */}
                  <Link
                    href="/vendor/register"
                    className="card-elevated hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-105 transform"
                  >
                    <div className="text-center space-y-6 p-8">
                      <div className="w-20 h-20 bg-black dark:bg-white rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                        <FaStore className="text-white dark:text-black text-3xl" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                          Vendedor
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
                          Registra tu negocio y conecta con miles de compradores locales
                        </p>
                        <ul className="text-left space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            Registro de negocio con ubicación
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            Gestión de productos y stock
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            Estadísticas y reportes
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            Contacto directo con clientes
                          </li>
                        </ul>
                      </div>
                      <div className="flex items-center justify-center gap-2 text-black dark:text-white font-semibold">
                        <span>Registrarme como Vendedor</span>
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>

                  {/* Comprador Card */}
                  <Link
                    href="/buyer/register"
                    className="card-elevated hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-105 transform"
                  >
                    <div className="text-center space-y-6 p-8">
                      <div className="w-20 h-20 bg-black dark:bg-white rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                        <FaUser className="text-white dark:text-black text-3xl" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                          Comprador
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
                          Encuentra productos y vendedores cerca de ti
                        </p>
                        <ul className="text-left space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            Búsqueda por ubicación y categorías
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            Mapas interactivos con rutas
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            Contacto directo por WhatsApp
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            Perfil personalizado opcional
                          </li>
                        </ul>
                      </div>
                      <div className="flex items-center justify-center gap-2 text-black dark:text-white font-semibold">
                        <span>Explorar Productos</span>
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Quick Access */}
              <div className="mt-12">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  ¿Ya tienes una cuenta?
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/search"
                    className="btn-secondary flex items-center justify-center gap-2"
                  >
                    <FaUser />
                    Explorar sin Registro
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Info Note */}
        <InfoNote 
          id="role-selection-info"
          title="🎯 Selección de Rol"
        >
          • Elige tu rol para personalizar la experiencia<br/>
          • Vendedores: Registro completo con ubicación<br/>
          • Compradores: Exploración inmediata o registro opcional<br/>
          • Puedes cambiar de rol en cualquier momento
        </InfoNote>
      </div>
    </ErrorBoundary>
  )
} 