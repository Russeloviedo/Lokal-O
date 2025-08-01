'use client'
import { useState } from 'react'
import { FaMapMarkerAlt, FaSearch, FaRoute, FaWhatsapp, FaArrowLeft } from 'react-icons/fa'
import Link from 'next/link'
import ErrorBoundary from '../components/ErrorBoundary'
import DarkModeToggle from '../components/DarkModeToggle'
import GoogleMapsExample from '../components/GoogleMapsExample'

export default function MapsExamplePage() {
  const [activeTab, setActiveTab] = useState<'map' | 'info'>('map')

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DarkModeToggle />
        
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30">
          <div className="container-responsive py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                  <FaArrowLeft className="text-xl" />
                </Link>
                <div>
                  <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
                    Ejemplo de Google Maps
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Demostración de las APIs de Google Maps
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('map')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'map'
                      ? 'bg-lokalo-500 text-white'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  Mapa
                </button>
                <button
                  onClick={() => setActiveTab('info')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'info'
                      ? 'bg-lokalo-500 text-white'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  Información
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="container-responsive py-6">
          {activeTab === 'map' ? (
            <GoogleMapsExample />
          ) : (
            <div className="space-y-6">
              {/* Información sobre las APIs */}
              <div className="card">
                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
                  🗺️ APIs de Google Maps en Lokal'O
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                      ¿Qué APIs usamos?
                    </h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                      <li className="flex items-start gap-2">
                        <span className="text-lokalo-500 mt-1">•</span>
                        <span><strong>Maps JavaScript API:</strong> Para mostrar mapas interactivos</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-lokalo-500 mt-1">•</span>
                        <span><strong>Places API:</strong> Para búsqueda de lugares y autocompletado</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-lokalo-500 mt-1">•</span>
                        <span><strong>Geocoding API:</strong> Para convertir coordenadas a direcciones</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-lokalo-500 mt-1">•</span>
                        <span><strong>Directions API:</strong> Para calcular rutas de navegación</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                      Funcionalidades implementadas
                    </h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>Búsqueda de productos con vista de mapa</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>Cálculo de rutas desde la ubicación del usuario</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>Selección de ubicación para vendedores</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>Geocodificación automática de direcciones</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>Marcadores personalizados con información</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>Contacto directo por WhatsApp</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                      Cómo configurar
                    </h3>
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                      <ol className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
                        <li>1. Ve a <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="underline font-medium">Google Cloud Console</a></li>
                        <li>2. Crea un nuevo proyecto o selecciona uno existente</li>
                        <li>3. Habilita las APIs mencionadas arriba</li>
                        <li>4. Crea credenciales (API Key)</li>
                        <li>5. Agrega la API key en tu archivo <code className="bg-blue-100 dark:bg-blue-800 px-1 rounded">.env.local</code></li>
                        <li>6. Restringe la API key a tu dominio por seguridad</li>
                      </ol>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                      Variables de entorno necesarias
                    </h3>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                      <code className="text-sm text-gray-700 dark:text-gray-300">
                        NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_api_key_aqui
                      </code>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                      Próximas funcionalidades
                    </h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                      <li className="flex items-start gap-2">
                        <span className="text-orange-500 mt-1">🔄</span>
                        <span>Búsqueda por voz con reconocimiento de ubicación</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-orange-500 mt-1">🔄</span>
                        <span>Rutas optimizadas para diferentes medios de transporte</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-orange-500 mt-1">🔄</span>
                        <span>Notificaciones de proximidad</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-orange-500 mt-1">🔄</span>
                        <span>Análisis de tráfico en tiempo real</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Sticky Note */}
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 sticky bottom-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-yellow-200 dark:bg-yellow-800 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-yellow-800 dark:text-yellow-200 text-sm font-bold">💡</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-1">
                      Consejo de Desarrollo
                    </h4>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      Para probar las funcionalidades de mapas sin configurar Google Maps, 
                      puedes usar datos simulados. Sin embargo, para una experiencia completa 
                      con rutas reales y geocodificación, es necesario configurar las APIs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </ErrorBoundary>
  )
} 