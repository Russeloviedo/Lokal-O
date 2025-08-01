'use client'

export default function TestStylesPage() {
  return (
    <div className="min-h-screen gradient-primary p-8">
      <div className="container-responsive">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Test de Estilos
        </h1>
        
        <div className="space-y-6">
          {/* Test Cards */}
          <div className="card-elevated">
            <h2 className="text-2xl font-bold mb-4">Card Elevada</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Esta es una card con estilo Uber
            </p>
          </div>
          
          {/* Test Buttons */}
          <div className="space-y-4">
            <button className="btn-primary">
              Botón Primario
            </button>
            <button className="btn-secondary">
              Botón Secundario
            </button>
          </div>
          
          {/* Test Inputs */}
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="Campo de texto" 
              className="input-field"
            />
            <input 
              type="email" 
              placeholder="Email" 
              className="input-search"
            />
          </div>
          
          {/* Test Gradient */}
          <div className="h-32 gradient-accent rounded-xl flex items-center justify-center">
            <span className="text-white font-bold">Gradiente</span>
          </div>
        </div>
      </div>
    </div>
  )
} 