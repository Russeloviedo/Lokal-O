// Configuración y utilidades para Google Maps API

export const GOOGLE_MAPS_CONFIG = {
  apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  libraries: ['places'] as const,
  defaultCenter: {
    lat: 19.4326, // Ciudad de México
    lng: -99.1332
  },
  defaultZoom: 14
}

// Tipos para las APIs de Google Maps
export interface GoogleMapsLocation {
  lat: number
  lng: number
  address: string
}

export interface VendorLocation extends GoogleMapsLocation {
  id: string
  name: string
  category: string
  rating: number
  distance: number
  phone: string
  description?: string
}

// Función para validar si la API key está configurada
export const isGoogleMapsConfigured = (): boolean => {
  return !!GOOGLE_MAPS_CONFIG.apiKey && GOOGLE_MAPS_CONFIG.apiKey !== 'your_google_maps_api_key_here'
}

// Función para obtener la distancia entre dos puntos (fórmula de Haversine)
export const calculateDistance = (
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number => {
  const R = 6371 // Radio de la Tierra en km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Función para formatear la distancia
export const formatDistance = (distance: number): string => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`
  }
  return `${distance.toFixed(1)}km`
}

// Función para obtener la dirección desde coordenadas
export const getAddressFromCoords = async (
  lat: number,
  lng: number,
  geocoder?: google.maps.Geocoder
): Promise<string> => {
  if (!geocoder) {
    return 'Ubicación seleccionada'
  }

  try {
    const response = await geocoder.geocode({ location: { lat, lng } })
    return response.results[0]?.formatted_address || 'Ubicación seleccionada'
  } catch (error) {
    console.error('Error geocoding location:', error)
    return 'Ubicación seleccionada'
  }
}

// Función para obtener coordenadas desde una dirección
export const getCoordsFromAddress = async (
  address: string,
  geocoder?: google.maps.Geocoder
): Promise<{ lat: number; lng: number } | null> => {
  if (!geocoder) {
    return null
  }

  try {
    const response = await geocoder.geocode({ address })
    const location = response.results[0]?.geometry.location
    if (location) {
      return {
        lat: location.lat(),
        lng: location.lng()
      }
    }
    return null
  } catch (error) {
    console.error('Error geocoding address:', error)
    return null
  }
}

// Función para calcular una ruta
export const calculateRoute = async (
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number },
  travelMode: google.maps.TravelMode = google.maps.TravelMode.WALKING
): Promise<google.maps.DirectionsResult | null> => {
  try {
    const directionsService = new google.maps.DirectionsService()
    const result = await directionsService.route({
      origin,
      destination,
      travelMode
    })
    return result
  } catch (error) {
    console.error('Error calculating route:', error)
    return null
  }
}

// Estilos personalizados para el mapa
export const mapStyles = [
  {
    featureType: 'poi',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }]
  },
  {
    featureType: 'transit',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }]
  }
]

// Opciones por defecto para el mapa
export const defaultMapOptions: google.maps.MapOptions = {
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
  styles: mapStyles
}

// Iconos personalizados para marcadores
export const createCustomMarkerIcon = (
  color: string = '#10B981',
  size: number = 32
): google.maps.Icon => ({
  url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${size/2}" cy="${size/2}" r="${size/2 - 2}" fill="${color}" stroke="white" stroke-width="2"/>
      <path d="M${size/2} ${size/4}C${size/2 - size/8} ${size/4} ${size/4} ${size/2.5} ${size/4} ${size/2}C${size/4} ${size/2.5} ${size/2 - size/8} ${size/1.5} ${size/2} ${size/1.5}C${size/2 + size/8} ${size/1.5} ${size*3/4} ${size/2.5} ${size*3/4} ${size/2}C${size*3/4} ${size/2.5} ${size/2 + size/8} ${size/4} ${size/2} ${size/4}ZM${size/2} ${size/2}C${size/2 - size/8} ${size/2} ${size/2 - size/8} ${size/2.5} ${size/2} ${size/2.5}C${size/2 + size/8} ${size/2.5} ${size/2 + size/8} ${size/2} ${size/2} ${size/2}Z" fill="white"/>
    </svg>
  `),
  scaledSize: new google.maps.Size(size, size)
})

export const createUserLocationIcon = (size: number = 24): google.maps.Icon => ({
  url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${size/2}" cy="${size/2}" r="${size/2 - 2}" fill="#3B82F6" stroke="white" stroke-width="2"/>
      <circle cx="${size/2}" cy="${size/2}" r="${size/6}" fill="white"/>
    </svg>
  `),
  scaledSize: new google.maps.Size(size, size)
}) 