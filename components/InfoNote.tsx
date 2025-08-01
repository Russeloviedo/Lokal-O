'use client'
import { useState, useEffect } from 'react'
import { FaTimes, FaEye, FaEyeSlash } from 'react-icons/fa'

interface InfoNoteProps {
  title: string
  children: React.ReactNode
  id: string // Unique identifier for localStorage
  position?: 'bottom-left' | 'bottom-right' | 'top-right'
}

export default function InfoNote({ title, children, id, position = 'bottom-left' }: InfoNoteProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isPermanentlyHidden, setIsPermanentlyHidden] = useState(false)

  useEffect(() => {
    // Check if user has permanently hidden this note
    const hiddenNotes = JSON.parse(localStorage.getItem('hiddenInfoNotes') || '[]')
    if (hiddenNotes.includes(id)) {
      setIsPermanentlyHidden(true)
      setIsVisible(false)
    }
  }, [id])

  const handleClose = () => {
    setIsVisible(false)
  }

  const handlePermanentlyHide = () => {
    const hiddenNotes = JSON.parse(localStorage.getItem('hiddenInfoNotes') || '[]')
    if (!hiddenNotes.includes(id)) {
      hiddenNotes.push(id)
      localStorage.setItem('hiddenInfoNotes', JSON.stringify(hiddenNotes))
    }
    setIsPermanentlyHidden(true)
    setIsVisible(false)
  }

  const handleShow = () => {
    setIsVisible(true)
  }

  const handlePermanentlyShow = () => {
    const hiddenNotes = JSON.parse(localStorage.getItem('hiddenInfoNotes') || '[]')
    const updatedNotes = hiddenNotes.filter((noteId: string) => noteId !== id)
    localStorage.setItem('hiddenInfoNotes', JSON.stringify(updatedNotes))
    setIsPermanentlyHidden(false)
    setIsVisible(true)
  }

  // If permanently hidden, show a small toggle button
  if (isPermanentlyHidden) {
    return (
      <div className={`fixed z-40 ${getPositionClasses(position)}`}>
        <button
          onClick={handlePermanentlyShow}
          className="bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-200 group"
          title="Mostrar información"
        >
          <FaEye className="text-yellow-600 dark:text-yellow-400 text-sm group-hover:scale-110 transition-transform" />
        </button>
      </div>
    )
  }

  if (!isVisible) {
    return (
      <div className={`fixed z-40 ${getPositionClasses(position)}`}>
        <button
          onClick={handleShow}
          className="bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-200 group"
          title="Mostrar información"
        >
          <FaEye className="text-yellow-600 dark:text-yellow-400 text-sm group-hover:scale-110 transition-transform" />
        </button>
      </div>
    )
  }

  return (
    <div className={`fixed z-40 ${getPositionClasses(position)}`}>
      <div className="bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-4 max-w-xs shadow-lg">
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 text-sm">
                {title}
              </h4>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClose}
                  className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-200 transition-colors p-1"
                  title="Ocultar temporalmente"
                >
                  <FaEyeSlash className="text-xs" />
                </button>
                <button
                  onClick={handlePermanentlyHide}
                  className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-200 transition-colors p-1"
                  title="Ocultar permanentemente"
                >
                  <FaTimes className="text-xs" />
                </button>
              </div>
            </div>
            <div className="text-yellow-700 dark:text-yellow-300 text-xs">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function getPositionClasses(position: string): string {
  switch (position) {
    case 'bottom-right':
      return 'bottom-4 right-4'
    case 'top-right':
      return 'top-4 right-4'
    case 'bottom-left':
    default:
      return 'bottom-4 left-4'
  }
} 