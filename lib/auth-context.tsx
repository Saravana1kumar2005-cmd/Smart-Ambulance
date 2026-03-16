'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import type { User, Driver, Hospital, UserRole } from './types'

interface AuthState {
  user: User | null
  driver: Driver | null
  hospital: Hospital | null
  role: UserRole | null
  isAuthenticated: boolean
  isLoading: boolean
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string, role: UserRole) => Promise<boolean>
  signup: (data: SignupData) => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<User | Driver | Hospital>) => Promise<boolean>
}

interface SignupData {
  name: string
  email: string
  password: string
  phone: string
  role: UserRole
  bloodGroup?: string
  vehicleNumber?: string
  licenseNumber?: string
}

const AuthContext = createContext<AuthContextType | null>(null)

// Mock data for demonstration
const MOCK_USERS: Record<string, { user: User; password: string }> = {
  'user@test.com': {
    password: 'password123',
    user: {
      id: 'user-1',
      name: 'Rajesh Kumar',
      email: 'user@test.com',
      phone: '+91 98765 43210',
      bloodGroup: 'O+',
      allergies: ['Penicillin'],
      medicalNotes: 'Diabetic patient',
      emergencyContacts: [
        { name: 'Priya Kumar', phone: '+91 98765 43211', relationship: 'Wife' },
      ],
      role: 'user',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  'admin@test.com': {
    password: 'admin123',
    user: {
      id: 'admin-1',
      name: 'Admin User',
      email: 'admin@test.com',
      phone: '+91 98765 00000',
      bloodGroup: 'A+',
      allergies: [],
      medicalNotes: '',
      emergencyContacts: [],
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
}

const MOCK_DRIVERS: Record<string, { driver: Driver; password: string }> = {
  'driver@test.com': {
    password: 'driver123',
    driver: {
      id: 'driver-1',
      name: 'Suresh Ambulance Driver',
      email: 'driver@test.com',
      phone: '+91 98765 11111',
      vehicleNumber: 'TN-01-AB-1234',
      licenseNumber: 'DL-123456789',
      status: 'available',
      currentLocation: { lat: 13.0827, lng: 80.2707 },
      ambulanceId: 'amb-1',
      rating: 4.8,
      totalTrips: 156,
      isVerified: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
}

const MOCK_HOSPITALS: Record<string, { hospital: Hospital; password: string }> = {
  'hospital@test.com': {
    password: 'hospital123',
    hospital: {
      id: 'hospital-1',
      name: 'Apollo Hospitals',
      location: { lat: 13.0604, lng: 80.2496, address: 'Greams Road, Chennai' },
      availableBeds: 45,
      icuBeds: 12,
      emergencyCapacity: 20,
      phone: '+91 44 2829 3333',
      email: 'hospital@test.com',
      specialties: ['Cardiology', 'Neurology', 'Trauma Care', 'Orthopedics'],
      ambulances: [],
      isActive: true,
      createdAt: new Date('2020-01-01'),
      updatedAt: new Date(),
    },
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    driver: null,
    hospital: null,
    role: null,
    isAuthenticated: false,
    isLoading: true,
  })

  // Load auth state from localStorage on mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('ambulance_auth')
    if (savedAuth) {
      try {
        const parsed = JSON.parse(savedAuth)
        setState({
          ...parsed,
          isLoading: false,
        })
      } catch {
        setState(prev => ({ ...prev, isLoading: false }))
      }
    } else {
      setState(prev => ({ ...prev, isLoading: false }))
    }
  }, [])

  const login = useCallback(async (email: string, password: string, role: UserRole): Promise<boolean> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))

    if (role === 'driver') {
      const driverData = MOCK_DRIVERS[email]
      if (driverData && driverData.password === password) {
        const newState = {
          user: null,
          driver: driverData.driver,
          hospital: null,
          role: 'driver' as UserRole,
          isAuthenticated: true,
          isLoading: false,
        }
        setState(newState)
        localStorage.setItem('ambulance_auth', JSON.stringify(newState))
        return true
      }
    } else if (role === 'admin') {
      const userData = MOCK_USERS[email]
      if (userData && userData.password === password && userData.user.role === role) {
        const newState = {
          user: userData.user,
          driver: null,
          hospital: null,
          role: userData.user.role,
          isAuthenticated: true,
          isLoading: false,
        }
        setState(newState)
        localStorage.setItem('ambulance_auth', JSON.stringify(newState))
        return true
      }
    } else {
      // Handle hospital login - we'll treat hospitals as a special user role
      const hospitalData = MOCK_HOSPITALS[email]
      if (hospitalData && hospitalData.password === password) {
        const newState = {
          user: null,
          driver: null,
          hospital: hospitalData.hospital,
          role: 'admin' as UserRole, // Use admin role for hospitals
          isAuthenticated: true,
          isLoading: false,
        }
        setState(newState)
        localStorage.setItem('ambulance_auth', JSON.stringify(newState))
        return true
      }

      // Handle regular user login
      const userData = MOCK_USERS[email]
      if (userData && userData.password === password && userData.user.role === role) {
        const newState = {
          user: userData.user,
          driver: null,
          hospital: null,
          role: userData.user.role,
          isAuthenticated: true,
          isLoading: false,
        }
        setState(newState)
        localStorage.setItem('ambulance_auth', JSON.stringify(newState))
        return true
      }
    }

    return false
  }, [])

  const signup = useCallback(async (data: SignupData): Promise<boolean> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))

    if (data.role === 'driver') {
      const newDriver: Driver = {
        id: `driver-${Date.now()}`,
        name: data.name,
        email: data.email,
        phone: data.phone,
        vehicleNumber: data.vehicleNumber || '',
        licenseNumber: data.licenseNumber || '',
        status: 'offline',
        rating: 0,
        totalTrips: 0,
        isVerified: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      const newState = {
        user: null,
        driver: newDriver,
        role: 'driver' as UserRole,
        isAuthenticated: true,
        isLoading: false,
      }
      setState(newState)
      localStorage.setItem('ambulance_auth', JSON.stringify(newState))
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: data.name,
        email: data.email,
        phone: data.phone,
        bloodGroup: data.bloodGroup || '',
        allergies: [],
        medicalNotes: '',
        emergencyContacts: [],
        role: data.role,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      const newState = {
        user: newUser,
        driver: null,
        role: data.role,
        isAuthenticated: true,
        isLoading: false,
      }
      setState(newState)
      localStorage.setItem('ambulance_auth', JSON.stringify(newState))
    }

    return true
  }, [])

  const logout = useCallback(() => {
    setState({
      user: null,
      driver: null,
      role: null,
      isAuthenticated: false,
      isLoading: false,
    })
    localStorage.removeItem('ambulance_auth')
  }, [])

  const updateProfile = useCallback(async (data: Partial<User | Driver>): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    
    setState(prev => {
      const newState = {
        ...prev,
        user: prev.user ? { ...prev.user, ...data } as User : null,
        driver: prev.driver ? { ...prev.driver, ...data } as Driver : null,
      }
      localStorage.setItem('ambulance_auth', JSON.stringify(newState))
      return newState
    })
    return true
  }, [])

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        signup,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
