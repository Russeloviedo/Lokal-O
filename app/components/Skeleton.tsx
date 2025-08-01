'use client'

interface SkeletonProps {
  type?: 'text' | 'image' | 'card' | 'button'
  lines?: number
  className?: string
}

export default function Skeleton({ 
  type = 'text', 
  lines = 1, 
  className = '' 
}: SkeletonProps) {
  const renderSkeleton = () => {
    switch (type) {
      case 'image':
        return (
          <div className={`skeleton w-full h-48 rounded-lg ${className}`} />
        )
      
      case 'card':
        return (
          <div className={`skeleton w-full h-32 rounded-lg ${className}`} />
        )
      
      case 'button':
        return (
          <div className={`skeleton w-24 h-10 rounded-lg ${className}`} />
        )
      
      case 'text':
      default:
        return (
          <div className="space-y-2">
            {Array.from({ length: lines }).map((_, index) => (
              <div 
                key={index}
                className={`skeleton h-4 ${index === lines - 1 ? 'w-3/4' : 'w-full'} ${className}`}
              />
            ))}
          </div>
        )
    }
  }

  return renderSkeleton()
} 