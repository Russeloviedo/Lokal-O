'use client'
import { useState, useRef } from 'react'
import { FaPlus, FaCamera, FaTimes, FaEdit, FaTrash, FaSave, FaArrowLeft, FaBox, FaDollarSign, FaFileAlt, FaStore } from 'react-icons/fa'
import Link from 'next/link'
import ErrorBoundary from '../../components/ErrorBoundary'
import DarkModeToggle from '../../components/DarkModeToggle'
import InfoNote from '../../components/InfoNote'

interface Product {
  id: string
  name: string
  description: string
  price: number
  stock: number
  image: File | null
  imageUrl: string | null
  category: string
}

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isAddingProduct, setIsAddingProduct] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>({
    name: '',
    description: '',
    price: 0,
    stock: 0,
    image: null,
    imageUrl: null,
    category: 'otros'
  })

  const categories = [
    { value: 'comida', label: '🍽️ Comida' },
    { value: 'ropa', label: '👕 Ropa' },
    { value: 'abarrotes', label: '🛒 Abarrotes' },
    { value: 'farmacia', label: '💊 Farmacia' },
    { value: 'otros', label: '📦 Otros' }
  ]

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      if (editingProduct) {
        setEditingProduct(prev => prev ? { ...prev, image: file, imageUrl } : null)
      } else {
        setNewProduct(prev => ({ ...prev, image: file, imageUrl }))
      }
    }
  }

  const handleRemoveImage = () => {
    if (editingProduct) {
      setEditingProduct(prev => prev ? { ...prev, image: null, imageUrl: null } : null)
    } else {
      setNewProduct(prev => ({ ...prev, image: null, imageUrl: null }))
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.description || newProduct.price <= 0 || newProduct.stock <= 0) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }

    const product: Product = {
      ...newProduct,
      id: Date.now().toString()
    }

    setProducts(prev => [...prev, product])
    setNewProduct({
      name: '',
      description: '',
      price: 0,
      stock: 0,
      image: null,
      imageUrl: null,
      category: 'otros'
    })
    setIsAddingProduct(false)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setIsAddingProduct(true)
  }

  const handleUpdateProduct = () => {
    if (!editingProduct) return

    if (!editingProduct.name || !editingProduct.description || editingProduct.price <= 0 || editingProduct.stock <= 0) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }

    setProducts(prev => prev.map(p => p.id === editingProduct.id ? editingProduct : p))
    setEditingProduct(null)
    setIsAddingProduct(false)
  }

  const handleDeleteProduct = (productId: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      setProducts(prev => prev.filter(p => p.id !== productId))
    }
  }

  const handleSaveInventory = async () => {
    if (products.length === 0) {
      alert('Agrega al menos un producto a tu inventario')
      return
    }

    setIsSubmitting(true)
    
    // Simular guardado
    setTimeout(() => {
      console.log('Inventario guardado:', products)
      alert('¡Inventario guardado exitosamente! Ya puedes recibir pedidos.')
      setIsSubmitting(false)
      
      // Redirigir al dashboard después de guardar el inventario
      setTimeout(() => {
        window.location.href = '/vendor/dashboard'
      }, 1500)
    }, 1500)
  }

  const handleSkipInventory = () => {
    if (confirm('¿Estás seguro de que quieres saltar el inventario? Podrás agregarlo más tarde desde tu dashboard.')) {
      alert('¡Perfecto! Ya puedes empezar a recibir pedidos. Puedes agregar productos desde tu dashboard.')
      setTimeout(() => {
        window.location.href = '/vendor/dashboard'
      }, 1500)
    }
  }

  const ProductForm = ({ product, onSave, onCancel }: { 
    product: Omit<Product, 'id'>, 
    onSave: () => void, 
    onCancel: () => void 
  }) => (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-6 border border-gray-100 dark:border-gray-700 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          {editingProduct ? 'Editar Producto' : 'Agregar Producto'}
        </h3>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <FaTimes className="text-xl" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Imagen del producto */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Foto del Producto
          </label>
          <div className="flex items-center gap-4">
            <div className="relative">
              {product.imageUrl ? (
                <div className="relative">
                  <img
                    src={product.imageUrl}
                    alt="Producto"
                    className="w-24 h-24 rounded-xl object-cover border-2 border-gray-200 dark:border-gray-700"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                  >
                    <FaTimes />
                  </button>
                </div>
              ) : (
                <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600">
                  <FaCamera className="text-gray-400 text-xl" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="product-image"
              />
              <label
                htmlFor="product-image"
                className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 transform border border-gray-200 dark:border-gray-700 flex items-center gap-2 cursor-pointer text-sm"
              >
                <FaCamera />
                {product.imageUrl ? 'Cambiar Foto' : 'Subir Foto'}
              </label>
            </div>
          </div>
        </div>

        {/* Categoría */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Categoría
          </label>
          <select
            value={product.category}
            onChange={(e) => {
              if (editingProduct) {
                setEditingProduct(prev => prev ? { ...prev, category: e.target.value } : null)
              } else {
                setNewProduct(prev => ({ ...prev, category: e.target.value }))
              }
            }}
            className="w-full px-4 py-4 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-medium"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Nombre del producto */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Nombre del Producto *
        </label>
        <input
          type="text"
          value={product.name}
          onChange={(e) => {
            if (editingProduct) {
              setEditingProduct(prev => prev ? { ...prev, name: e.target.value } : null)
            } else {
              setNewProduct(prev => ({ ...prev, name: e.target.value }))
            }
          }}
          className="w-full px-4 py-4 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 font-medium"
          placeholder="Ej: Tacos de Pastor"
          required
        />
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Descripción *
        </label>
        <textarea
          value={product.description}
          onChange={(e) => {
            if (editingProduct) {
              setEditingProduct(prev => prev ? { ...prev, description: e.target.value } : null)
            } else {
              setNewProduct(prev => ({ ...prev, description: e.target.value }))
            }
          }}
          rows={3}
          className="w-full px-4 py-4 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 font-medium resize-none"
          placeholder="Describe tu producto..."
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Precio */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Precio ($) *
          </label>
          <div className="relative">
            <input
              type="number"
              value={product.price}
              onChange={(e) => {
                if (editingProduct) {
                  setEditingProduct(prev => prev ? { ...prev, price: parseFloat(e.target.value) || 0 } : null)
                } else {
                  setNewProduct(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))
                }
              }}
              min="0"
              step="0.01"
              className="w-full px-4 py-4 pl-10 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 font-medium"
              placeholder="0.00"
              required
            />
            <FaDollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Stock */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Stock *
          </label>
          <div className="relative">
            <input
              type="number"
              value={product.stock}
              onChange={(e) => {
                if (editingProduct) {
                  setEditingProduct(prev => prev ? { ...prev, stock: parseInt(e.target.value) || 0 } : null)
                } else {
                  setNewProduct(prev => ({ ...prev, stock: parseInt(e.target.value) || 0 }))
                }
              }}
              min="0"
              className="w-full px-4 py-4 pl-10 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 font-medium"
              placeholder="0"
              required
            />
            <FaBox className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Botones */}
      <div className="flex gap-4">
        <button
          onClick={onCancel}
          className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 transform border border-gray-200 dark:border-gray-700 flex items-center gap-2 flex-1 justify-center"
        >
          <FaTimes />
          Cancelar
        </button>
        <button
          onClick={onSave}
          className="bg-black dark:bg-white text-white dark:text-black font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2 flex-1 justify-center"
        >
          <FaSave />
          {editingProduct ? 'Actualizar' : 'Agregar'}
        </button>
      </div>
    </div>
  )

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
                    Mi Inventario
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Agrega tus productos para empezar a vender
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {products.length} productos
                </span>
                <button
                  onClick={() => setIsAddingProduct(true)}
                  className="bg-black dark:bg-white text-white dark:text-black font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2"
                >
                  <FaPlus />
                  Agregar Producto
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            {/* Formulario de producto */}
            {isAddingProduct && (
              <ProductForm
                product={editingProduct || newProduct}
                onSave={editingProduct ? handleUpdateProduct : handleAddProduct}
                onCancel={() => {
                  setIsAddingProduct(false)
                  setEditingProduct(null)
                  setNewProduct({
                    name: '',
                    description: '',
                    price: 0,
                    stock: 0,
                    image: null,
                    imageUrl: null,
                    category: 'otros'
                  })
                }}
              />
            )}

            {/* Lista de productos */}
            {products.length === 0 && !isAddingProduct ? (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-8 border border-gray-100 dark:border-gray-700 text-center">
                <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaBox className="text-gray-400 text-2xl" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  No tienes productos aún
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Agrega tu primer producto para empezar a vender
                </p>
                <button
                  onClick={() => setIsAddingProduct(true)}
                  className="bg-black dark:bg-white text-white dark:text-black font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2 mx-auto"
                >
                  <FaPlus />
                  Agregar Primer Producto
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700 overflow-hidden">
                    {/* Imagen del producto */}
                    <div className="h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <FaBox className="text-gray-400 text-4xl" />
                      )}
                    </div>
                    
                    {/* Información del producto */}
                    <div className="p-6 space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full">
                            {categories.find(c => c.value === product.category)?.label}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleEditProduct(product)}
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 p-1"
                              title="Editar"
                            >
                              <FaEdit />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200 p-1"
                              title="Eliminar"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                          {product.name}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                              ${product.price.toFixed(2)}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Precio</p>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-semibold text-gray-900 dark:text-white">
                              {product.stock}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Stock</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Botones de acción */}
            <div className="flex justify-center gap-4 flex-wrap">
              {products.length > 0 ? (
                <>
                  <button
                    onClick={handleSaveInventory}
                    disabled={isSubmitting}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Guardando...
                      </>
                    ) : (
                      <>
                        <FaSave />
                        Guardar Inventario
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={handleSkipInventory}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2"
                  >
                    <FaStore />
                    Ir al Dashboard
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleSkipInventory}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 transform flex items-center gap-2"
                  >
                    <FaStore />
                    Saltar Inventario
                  </button>
                  
                  <Link
                    href="/vendor/dashboard"
                    className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 transform border border-gray-200 dark:border-gray-700 flex items-center gap-2"
                  >
                    <FaStore />
                    Ir al Dashboard
                  </Link>
                </>
              )}
            </div>
          </div>
        </main>

        {/* Info Note */}
        <InfoNote 
          id="inventory-info"
          title="📦 Gestión de Inventario"
        >
          • Agrega fotos claras de tus productos<br/>
          • Describe bien cada artículo<br/>
          • Mantén actualizado el stock<br/>
          • Los precios deben ser competitivos
        </InfoNote>
      </div>
    </ErrorBoundary>
  )
} 