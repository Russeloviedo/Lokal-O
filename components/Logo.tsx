import React from 'react'
import Image from 'next/image'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  className?: string
}

export default function Logo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo Image */}
      <div className={`${sizeClasses[size]} relative overflow-hidden rounded-lg`}>
        <Image
          src="/logo.png"
          alt="Lokal'O Logo"
          fill
          className="object-cover"
          priority
        />
      </div>
      
      {/* Text */}
      {showText && (
        <span className={`font-bold text-teal-700 dark:text-teal-300 ${textSizes[size]}`}>
          Lokal'O
        </span>
      )}
    </div>
  )
} 