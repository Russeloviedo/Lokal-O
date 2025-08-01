'use client'

import { FaWhatsapp, FaStar, FaMapMarkerAlt, FaArrowLeft, FaHeart, FaShare } from 'react-icons/fa'
import Link from 'next/link'

const mockProduct = {
  id: 1,
  name: 'Tacos de Pastor',
  description: 'Deliciosos tacos de pastor con carne marinada, piña, cilantro y cebolla. Preparados al momento con tortillas hechas a mano. Incluye salsa verde y roja.',
  vendor: 'Doña María',
  vendorType: 'informal',
  price: '$25',
  originalPrice: '$30',
  rating: 4.8,
  reviews: 127,
  distance: '0.5 km',
  location: 'Mercado Central, Stand 15',
  phone: '+52 55 1234 5678',
  images: ['/api/placeholder/400/300'],
  category: 'comida',
  available: true,
  preparationTime: '15 min',
  minimumOrder: '$50'
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const handleWhatsAppContact = () => {
    const message = `Hola! Me interesa el producto "${mockProduct.name}" que vi en Lokal'O. ¿Tienes disponibilidad?`
    const whatsappUrl = `https://wa.me/${mockProduct.phone}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between">
            <Link href="/search" className="text-lokalo-600">
              <FaArrowLeft />
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Detalle del Producto</h1>
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-red-500">
                <FaHeart />
              </button>
              <button className="p-2 text-gray-400 hover:text-lokalo-500">
                <FaShare />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Product Image */}
      <section className="p-4">
        <div className="max-w-md mx-auto">
          <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center mb-4">
            <div className="text-center">
              <div className="w-24 h-24 bg-lokalo-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-lokalo-600 text-3xl">🍽️</span>
              </div>
              <p className="text-gray-500">Imagen del producto</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Info */}
      <section className="p-4">
        <div className="max-w-md mx-auto">
          <div className="card">
            <div className="mb-4">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{mockProduct.name}</h1>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-2xl font-bold text-lokalo-600">{mockProduct.price}</span>
                <span className="text-lg text-gray-400 line-through">{mockProduct.originalPrice}</span>
                <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-sm font-medium">
                  -17%
                </span>
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <FaStar className="text-yellow-400" />
                  <span className="font-medium">{mockProduct.rating}</span>
                  <span className="text-gray-500">({mockProduct.reviews} reseñas)</span>
                </div>
                <div className="flex items-center gap-1">
                  <FaMapMarkerAlt className="text-gray-400" />
                  <span className="text-gray-600">{mockProduct.distance}</span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">Descripción</h3>
              <p className="text-gray-600 leading-relaxed">{mockProduct.description}</p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Tiempo de preparación:</span>
                <span className="font-medium">{mockProduct.preparationTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Pedido mínimo:</span>
                <span className="font-medium">{mockProduct.minimumOrder}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ubicación:</span>
                <span className="font-medium">{mockProduct.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vendor Info */}
      <section className="p-4">
        <div className="max-w-md mx-auto">
          <div className="card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-lokalo-100 rounded-full flex items-center justify-center">
                <span className="text-lokalo-600 text-2xl">👩‍🍳</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{mockProduct.vendor}</h3>
                <p className="text-sm text-gray-600">Vendedor {mockProduct.vendorType}</p>
                <div className="flex items-center gap-1 mt-1">
                  <FaStar className="text-yellow-400 text-sm" />
                  <span className="text-sm text-gray-600">{mockProduct.rating} ({mockProduct.reviews} reseñas)</span>
                </div>
              </div>
            </div>
            
            <Link href={`/vendor/${mockProduct.vendor}`} className="btn-outline w-full">
              Ver más productos de {mockProduct.vendor}
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Button */}
      <section className="p-4 pb-8">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleWhatsAppContact}
            className="btn-secondary w-full flex items-center justify-center gap-3 text-lg py-4"
          >
            <FaWhatsapp className="text-xl" />
            Contactar por WhatsApp
          </button>
        </div>
      </section>

      {/* Sticky Note */}
      <div className="fixed bottom-4 right-4 bg-green-100 border-l-4 border-green-400 p-4 rounded-lg shadow-lg max-w-xs">
        <p className="text-sm text-green-800">
          <strong>📱 Vista de Producto:</strong> Los compradores pueden ver detalles completos del producto, 
          información del vendedor y contactar directamente por WhatsApp.
        </p>
      </div>
    </div>
  )
} 