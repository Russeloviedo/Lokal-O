// TypeScript declarations for Google Maps API

declare global {
  interface Window {
    google: typeof google
  }
}

declare namespace google.maps {
  interface MapOptions {
    zoomControl?: boolean
    streetViewControl?: boolean
    mapTypeControl?: boolean
    fullscreenControl?: boolean
    styles?: MapTypeStyle[]
  }

  interface MapTypeStyle {
    featureType?: string
    elementType?: string
    stylers?: Array<{ [key: string]: any }>
  }

  interface LatLng {
    lat(): number
    lng(): number
  }

  interface MapMouseEvent {
    latLng?: LatLng
  }

  interface Map {
    panTo(latLng: LatLng): void
  }

  interface Geocoder {
    geocode(request: GeocoderRequest): Promise<GeocoderResult>
  }

  interface GeocoderRequest {
    address?: string
    location?: LatLng
  }

  interface GeocoderResult {
    results: GeocoderResult[]
  }

  interface GeocoderResult {
    formatted_address: string
    geometry: {
      location: LatLng
    }
  }

  interface DirectionsService {
    route(request: DirectionsRequest): Promise<DirectionsResult>
  }

  interface DirectionsRequest {
    origin: LatLng | string
    destination: LatLng | string
    travelMode: TravelMode
  }

  interface DirectionsResult {
    routes: DirectionsRoute[]
  }

  interface DirectionsRoute {
    legs: DirectionsLeg[]
  }

  interface DirectionsLeg {
    distance: {
      text: string
      value: number
    }
    duration: {
      text: string
      value: number
    }
    steps: DirectionsStep[]
  }

  interface DirectionsStep {
    instructions: string
    distance: {
      text: string
      value: number
    }
    duration: {
      text: string
      value: number
    }
  }

  enum TravelMode {
    DRIVING = 'DRIVING',
    WALKING = 'WALKING',
    BICYCLING = 'BICYCLING',
    TRANSIT = 'TRANSIT'
  }

  interface Icon {
    url: string
    scaledSize?: Size
  }

  interface Size {
    width: number
    height: number
  }

  interface MarkerOptions {
    position: LatLng
    icon?: Icon
    title?: string
    onClick?: (event: MouseEvent) => void
  }

  interface InfoWindowOptions {
    position: LatLng
    content?: string | Element
    onCloseClick?: () => void
  }

  interface DirectionsRendererOptions {
    directions?: DirectionsResult
    suppressMarkers?: boolean
    polylineOptions?: PolylineOptions
  }

  interface PolylineOptions {
    strokeColor?: string
    strokeWeight?: number
  }
}

export {} 