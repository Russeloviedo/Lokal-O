'use client'

interface SkeletonProps {
  type?: 'text' | 'image' | 'card' | 'button'
  className?: string
}

export default function Skeleton({ type = 'text', className = '' }: SkeletonProps) {
  const baseClasses = 'animate-pulse bg-gray-200 dark:bg-gray-700'
  
  switch (type) {
    case 'text':
      return (
        <div className={`h-4 ${baseClasses} rounded ${className}`}></div>
      )
    case 'image':
      return (
        <div className={`aspect-square ${baseClasses} rounded-xl ${className}`}></div>
      )
    case 'card':
      return (
        <div className={`p-4 ${baseClasses} rounded-xl ${className}`}>
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mb-1"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
        </div>
      )
    case 'button':
      return (
        <div className={`h-10 ${baseClasses} rounded-lg ${className}`}></div>
      )
    default:
      return (
        <div className={`h-4 ${baseClasses} rounded ${className}`}></div>
      )
  }
} 