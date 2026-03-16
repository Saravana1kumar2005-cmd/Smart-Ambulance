// Smart Ambulance Booking System - Type Definitions

export type UserRole = 'user' | 'driver' | 'admin'

export type DriverStatus = 'available' | 'busy' | 'offline'

export type RequestStatus = 
  | 'pending' 
  | 'accepted' 
  | 'en_route' 
  | 'arrived' 
  | 'in_progress' 
  | 'completed' 
  | 'cancelled'

export type Priority = 'critical' | 'high' | 'medium' | 'low'

export interface Location {
  lat: number
  lng: number
  address?: string
}

export interface User {
  id: string
  name: string
  email: string
  phone: string
  bloodGroup: string
  allergies: string[]
  medicalNotes: string
  emergencyContacts: EmergencyContact[]
  location?: Location
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

export interface EmergencyContact {
  name: string
  phone: string
  relationship: string
}

export interface Driver {
  id: string
  name: string
  email: string
  phone: string
  vehicleNumber: string
  licenseNumber: string
  status: DriverStatus
  currentLocation?: Location
  ambulanceId?: string
  rating: number
  totalTrips: number
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Ambulance {
  id: string
  vehicleNumber: string
  driverId?: string
  driver?: Driver
  status: DriverStatus
  location?: Location
  type: 'basic' | 'advanced' | 'icu'
  equipment: string[]
  capacity: number
  hospitalId?: string
  createdAt: Date
  updatedAt: Date
}

export interface Hospital {
  id: string
  name: string
  location: Location
  availableBeds: number
  icuBeds: number
  emergencyCapacity: number
  phone: string
  email: string
  specialties: string[]
  ambulances: Ambulance[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface AmbulanceRequest {
  id: string
  userId: string
  user?: User
  ambulanceId?: string
  ambulance?: Ambulance
  driverId?: string
  driver?: Driver
  hospitalId?: string
  hospital?: Hospital
  userLocation: Location
  pickupAddress: string
  ambulanceLocation?: Location
  status: RequestStatus
  priority: Priority
  emergencyType: string
  description: string
  requestTime: Date
  acceptedTime?: Date
  arrivedTime?: Date
  completedTime?: Date
  eta?: number // in minutes
  distance?: number // in km
  route?: Location[]
  messages: ChatMessage[]
  createdAt: Date
  updatedAt: Date
}

export interface ChatMessage {
  id: string
  requestId: string
  senderId: string
  senderRole: UserRole
  message: string
  timestamp: Date
  isRead: boolean
}

export interface Analytics {
  totalRequests: number
  completedRequests: number
  pendingRequests: number
  averageResponseTime: number // in minutes
  activeAmbulances: number
  totalAmbulances: number
  totalDrivers: number
  availableDrivers: number
  requestsByPriority: {
    critical: number
    high: number
    medium: number
    low: number
  }
  requestsByHour: { hour: string; requests: number }[]
  accidentHotspots: { location: Location; count: number }[]
  monthlyRequests: { month: string; requests: number }[]
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'request' | 'status' | 'message' | 'system'
  isRead: boolean
  data?: Record<string, unknown>
  createdAt: Date
}

// Socket Events
export interface SocketEvents {
  // Client to Server
  'join-room': (roomId: string) => void
  'leave-room': (roomId: string) => void
  'location-update': (data: { requestId: string; location: Location }) => void
  'send-message': (data: { requestId: string; message: string }) => void
  'request-status-update': (data: { requestId: string; status: RequestStatus }) => void
  
  // Server to Client
  'location-updated': (data: { requestId: string; location: Location; eta?: number }) => void
  'new-message': (message: ChatMessage) => void
  'status-updated': (data: { requestId: string; status: RequestStatus }) => void
  'new-request': (request: AmbulanceRequest) => void
  'request-accepted': (data: { requestId: string; driver: Driver; ambulance: Ambulance; eta: number }) => void
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  page: number
  totalPages: number
  totalItems: number
  hasMore: boolean
}
