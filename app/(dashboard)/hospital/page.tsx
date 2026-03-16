'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Ambulance,
  Users,
  Bed,
  Activity,
  MapPin,
  Phone,
  Clock,
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  Navigation
} from 'lucide-react'
import { mockHospitals, mockAmbulances, mockDrivers, mockRequests } from '@/lib/mock-data'
import type { Hospital, Ambulance as AmbulanceType, Driver } from '@/lib/types'

// Mock hospital data - in real app this would come from auth context
const currentHospital = mockHospitals[0]

export default function HospitalDashboard() {
  const [ambulances, setAmbulances] = useState<AmbulanceType[]>([])
  const [activeRequests, setActiveRequests] = useState<any[]>([])
  const [stats, setStats] = useState({
    totalAmbulances: 0,
    availableAmbulances: 0,
    activeTrips: 0,
    totalBeds: currentHospital.availableBeds + currentHospital.icuBeds,
    availableBeds: currentHospital.availableBeds,
    icuBeds: currentHospital.icuBeds,
  })

  useEffect(() => {
    // Filter ambulances for this hospital
    const hospitalAmbulances = mockAmbulances.filter(amb => amb.hospitalId === currentHospital.id)
    setAmbulances(hospitalAmbulances)

    // Get active requests for this hospital
    const hospitalRequests = mockRequests.filter(req => req.hospitalId === currentHospital.id && req.status !== 'completed')
    setActiveRequests(hospitalRequests)

    // Calculate stats
    const availableAmbulances = hospitalAmbulances.filter(amb => amb.status === 'available').length
    const activeTrips = hospitalRequests.filter(req => req.status === 'en_route' || req.status === 'in_progress').length

    setStats(prev => ({
      ...prev,
      totalAmbulances: hospitalAmbulances.length,
      availableAmbulances,
      activeTrips,
    }))
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800'
      case 'busy': return 'bg-red-100 text-red-800'
      case 'offline': return 'bg-gray-100 text-gray-800'
      default: return 'bg-blue-100 text-blue-800'
    }
  }

  const getRequestStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'accepted': return 'bg-blue-100 text-blue-800'
      case 'en_route': return 'bg-orange-100 text-orange-800'
      case 'arrived': return 'bg-purple-100 text-purple-800'
      case 'in_progress': return 'bg-indigo-100 text-indigo-800'
      case 'completed': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{currentHospital.name}</h1>
        <p className="text-gray-600 mt-1">{currentHospital.location.address}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Ambulances</CardTitle>
            <Ambulance className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalAmbulances}</div>
            <p className="text-xs text-muted-foreground">
              {stats.availableAmbulances} available
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Trips</CardTitle>
            <Navigation className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeTrips}</div>
            <p className="text-xs text-muted-foreground">
              Ambulances en route
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Beds</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.availableBeds}</div>
            <p className="text-xs text-muted-foreground">
              {stats.icuBeds} ICU beds available
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Emergency Capacity</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentHospital.emergencyCapacity}</div>
            <p className="text-xs text-muted-foreground">
              Emergency slots available
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Active Requests */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Active Ambulance Requests
          </CardTitle>
          <CardDescription>
            Current emergency requests assigned to your ambulances
          </CardDescription>
        </CardHeader>
        <CardContent>
          {activeRequests.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No active requests at the moment
            </div>
          ) : (
            <div className="space-y-4">
              {activeRequests.map((request) => {
                const ambulance = ambulances.find(a => a.id === request.ambulanceId)
                const driver = ambulance ? mockDrivers.find(d => d.id === ambulance.driverId) : null

                return (
                  <div key={request.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getRequestStatusColor(request.status)}>
                            {request.status.replace('_', ' ').toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="capitalize">
                            {request.priority} Priority
                          </Badge>
                        </div>
                        <h3 className="font-semibold">{request.emergencyType}</h3>
                        <p className="text-sm text-gray-600 mt-1">{request.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {request.pickupAddress}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {request.eta ? `${request.eta} min ETA` : 'Calculating...'}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        {driver && (
                          <div className="text-sm">
                            <p className="font-medium">{driver.name}</p>
                            <p className="text-gray-500">{driver.phone}</p>
                            <p className="text-gray-500">{ambulance?.vehicleNumber}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Message Driver
                      </Button>
                      <Button size="sm" variant="outline">
                        <Phone className="h-4 w-4 mr-1" />
                        Call Driver
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Ambulance Fleet */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ambulance className="h-5 w-5" />
            Ambulance Fleet
          </CardTitle>
          <CardDescription>
            Status of all ambulances assigned to your hospital
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ambulances.map((ambulance) => {
              const driver = mockDrivers.find(d => d.id === ambulance.driverId)
              const activeRequest = activeRequests.find(r => r.ambulanceId === ambulance.id)

              return (
                <div key={ambulance.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{ambulance.vehicleNumber}</h3>
                      <Badge className={getStatusColor(ambulance.status)}>
                        {ambulance.status}
                      </Badge>
                    </div>
                    <Badge variant="outline">{ambulance.type}</Badge>
                  </div>

                  {driver && (
                    <div className="flex items-center gap-3 mb-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{driver.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{driver.name}</p>
                        <p className="text-xs text-gray-500">{driver.phone}</p>
                      </div>
                    </div>
                  )}

                  {activeRequest && (
                    <div className="bg-blue-50 border border-blue-200 rounded p-2 mb-3">
                      <p className="text-sm font-medium text-blue-900">Active Mission</p>
                      <p className="text-xs text-blue-700">{activeRequest.emergencyType}</p>
                      <p className="text-xs text-blue-700">{activeRequest.pickupAddress}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Navigation className="h-4 w-4 mr-1" />
                      Track
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Message
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}