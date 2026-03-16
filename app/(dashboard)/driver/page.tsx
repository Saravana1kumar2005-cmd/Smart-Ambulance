'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { 
  Ambulance, 
  MapPin, 
  Clock, 
  Phone, 
  Star,
  Navigation,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  TrendingUp,
  Circle,
  User
} from 'lucide-react'
import { toast } from 'sonner'
import { mockRequests } from '@/lib/mock-data'
import type { DriverStatus, AmbulanceRequest } from '@/lib/types'

// Simulated incoming request
const incomingRequest: AmbulanceRequest = {
  id: 'req-incoming',
  userId: 'user-5',
  userLocation: { lat: 13.0700, lng: 80.2900, address: '789 Emergency Lane, Anna Nagar' },
  pickupAddress: '789 Emergency Lane, Anna Nagar, Chennai',
  status: 'pending',
  priority: 'critical',
  emergencyType: 'Heart Attack',
  description: 'Elderly patient with severe chest pain, age 65',
  requestTime: new Date(),
  messages: [],
  createdAt: new Date(),
  updatedAt: new Date(),
}

export default function DriverDashboard() {
  const { driver, updateProfile } = useAuth()
  const [status, setStatus] = useState<DriverStatus>(driver?.status || 'available')
  const [showIncoming, setShowIncoming] = useState(true)
  const [isAccepting, setIsAccepting] = useState(false)

  const handleStatusChange = async (newStatus: DriverStatus) => {
    setStatus(newStatus)
    await updateProfile({ status: newStatus })
    toast.success(`Status updated to ${newStatus}`)
  }

  const acceptRequest = async () => {
    setIsAccepting(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setShowIncoming(false)
    toast.success('Request accepted! Navigate to the patient.')
    setIsAccepting(false)
  }

  const rejectRequest = () => {
    setShowIncoming(false)
    toast.info('Request declined')
  }

  const todayStats = {
    completed: 5,
    distance: 45.2,
    earnings: 2500,
    rating: 4.9,
  }

  return (
    <div className="space-y-6">
      {/* Welcome & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-sidebar-foreground">
            Welcome, {driver?.name?.split(' ')[0] || 'Driver'}
          </h1>
          <p className="text-sidebar-foreground/70 mt-1">
            Vehicle: {driver?.vehicleNumber}
          </p>
        </div>

        {/* Status Toggle */}
        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="space-y-1">
                <Label className="text-sidebar-foreground">Availability Status</Label>
                <div className="flex items-center gap-3">
                  {(['available', 'busy', 'offline'] as DriverStatus[]).map((s) => (
                    <button
                      key={s}
                      onClick={() => handleStatusChange(s)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                        status === s
                          ? s === 'available'
                            ? 'bg-green-500 text-white'
                            : s === 'busy'
                            ? 'bg-yellow-500 text-white'
                            : 'bg-gray-500 text-white'
                          : 'bg-sidebar-border text-sidebar-foreground/70 hover:bg-sidebar-border/80'
                      }`}
                    >
                      <Circle className={`w-2 h-2 inline mr-1 ${status === s ? 'fill-current' : ''}`} />
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Incoming Request Alert */}
      {showIncoming && status === 'available' && (
        <Card className="border-2 border-primary bg-primary/5 animate-pulse-slow">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <Badge className="bg-red-500 text-white">
                <AlertTriangle className="w-3 h-3 mr-1" />
                CRITICAL
              </Badge>
              <span className="text-sm text-sidebar-foreground/70">Just now</span>
            </div>
            <CardTitle className="text-xl text-sidebar-foreground">New Emergency Request</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-sidebar-foreground/70 mb-1">Emergency Type</div>
                <div className="font-semibold text-lg text-sidebar-foreground">{incomingRequest.emergencyType}</div>
              </div>
              <div>
                <div className="text-sm text-sidebar-foreground/70 mb-1">Distance</div>
                <div className="font-semibold text-lg text-sidebar-foreground">2.5 km away</div>
              </div>
              <div className="sm:col-span-2">
                <div className="text-sm text-sidebar-foreground/70 mb-1">Location</div>
                <div className="flex items-start gap-2 text-sidebar-foreground">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary" />
                  {incomingRequest.pickupAddress}
                </div>
              </div>
              <div className="sm:col-span-2">
                <div className="text-sm text-sidebar-foreground/70 mb-1">Details</div>
                <div className="text-sidebar-foreground">{incomingRequest.description}</div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                onClick={acceptRequest}
                disabled={isAccepting}
                className="flex-1 bg-green-600 hover:bg-green-700 gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                {isAccepting ? 'Accepting...' : 'Accept Request'}
              </Button>
              <Button
                onClick={rejectRequest}
                variant="outline"
                className="flex-1 border-red-500 text-red-500 hover:bg-red-50 gap-2"
              >
                <XCircle className="w-4 h-4" />
                Decline
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Today's Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-sidebar-foreground">{todayStats.completed}</div>
                <div className="text-sm text-sidebar-foreground/70">Trips Today</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Navigation className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-sidebar-foreground">{todayStats.distance} km</div>
                <div className="text-sm text-sidebar-foreground/70">Distance</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-sidebar-foreground">{todayStats.rating}</div>
                <div className="text-sm text-sidebar-foreground/70">Rating</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-sidebar-foreground">{driver?.totalTrips || 0}</div>
                <div className="text-sm text-sidebar-foreground/70">Total Trips</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link href="/driver/navigation">
          <Card className="bg-sidebar-accent border-sidebar-border hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                <Navigation className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-sidebar-foreground">Navigation</h3>
              <p className="text-sm text-sidebar-foreground/70 mt-1">View route to patient</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/driver/history">
          <Card className="bg-sidebar-accent border-sidebar-border hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-secondary/20 rounded-full flex items-center justify-center mb-4">
                <Clock className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="font-semibold text-sidebar-foreground">Trip History</h3>
              <p className="text-sm text-sidebar-foreground/70 mt-1">View completed trips</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/driver/profile">
          <Card className="bg-sidebar-accent border-sidebar-border hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-sidebar-border rounded-full flex items-center justify-center mb-4">
                <User className="w-7 h-7 text-sidebar-foreground" />
              </div>
              <h3 className="font-semibold text-sidebar-foreground">Profile</h3>
              <p className="text-sm text-sidebar-foreground/70 mt-1">Manage your details</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent Trips */}
      <Card className="bg-sidebar-accent border-sidebar-border">
        <CardHeader>
          <CardTitle className="text-sidebar-foreground flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Recent Trips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockRequests.filter(r => r.status === 'completed').slice(0, 3).map((trip) => (
              <div
                key={trip.id}
                className="flex items-center justify-between p-4 bg-sidebar rounded-lg border border-sidebar-border"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sidebar-foreground">{trip.emergencyType}</div>
                    <div className="text-sm text-sidebar-foreground/70 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {trip.pickupAddress.slice(0, 30)}...
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-sidebar-foreground">{trip.distance} km</div>
                  <div className="text-xs text-sidebar-foreground/70">
                    {new Date(trip.requestTime).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
