'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  AlertCircle, 
  MapPin, 
  Clock, 
  Phone, 
  Heart, 
  History,
  Ambulance,
  ArrowRight,
  CheckCircle2,
  Navigation
} from 'lucide-react'
import { mockRequests } from '@/lib/mock-data'

export default function UserDashboard() {
  const { user } = useAuth()
  const [activeRequest] = useState(mockRequests.find(r => r.status === 'en_route'))

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Welcome, {user?.name?.split(' ')[0] || 'User'}
          </h1>
          <p className="text-muted-foreground mt-1">
            Your emergency response dashboard
          </p>
        </div>
        <Link href="/user/emergency">
          <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90">
            <AlertCircle className="w-5 h-5" />
            Emergency Request
          </Button>
        </Link>
      </div>

      {/* Active Request Alert */}
      {activeRequest && (
        <Card className="border-primary bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center animate-pulse">
                  <Ambulance className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">Ambulance En Route</span>
                    <Badge variant="secondary" className="bg-primary/20 text-primary">
                      ETA: {activeRequest.eta} min
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Driver is on the way to your location
                  </p>
                </div>
              </div>
              <Link href="/user/tracking">
                <Button variant="outline" className="gap-2">
                  <Navigation className="w-4 h-4" />
                  Track Live
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/user/emergency">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">SOS Emergency</h3>
              <p className="text-sm text-muted-foreground mt-1">One-click ambulance request</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/user/tracking">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="font-semibold text-foreground">Live Tracking</h3>
              <p className="text-sm text-muted-foreground mt-1">Track ambulance location</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/user/history">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mb-4">
                <History className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="font-semibold text-foreground">Request History</h3>
              <p className="text-sm text-muted-foreground mt-1">View past emergencies</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/user/profile">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mb-4">
                <Heart className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="font-semibold text-foreground">Medical Profile</h3>
              <p className="text-sm text-muted-foreground mt-1">Manage health info</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Medical Info Card */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              Medical Information
            </CardTitle>
            <CardDescription>Your saved health details for emergencies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">Blood Group</span>
              <Badge variant="outline" className="text-primary border-primary">
                {user?.bloodGroup || 'Not Set'}
              </Badge>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">Allergies</span>
              <span className="text-foreground">
                {user?.allergies?.length ? user.allergies.join(', ') : 'None'}
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-muted-foreground">Medical Notes</span>
              <span className="text-foreground text-right max-w-[200px] truncate">
                {user?.medicalNotes || 'None'}
              </span>
            </div>
            <Link href="/user/profile">
              <Button variant="outline" className="w-full mt-2 gap-2">
                Update Medical Info
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-primary" />
              Emergency Contacts
            </CardTitle>
            <CardDescription>People to notify during emergencies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {user?.emergencyContacts?.length ? (
              user.emergencyContacts.map((contact, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <div className="font-medium text-foreground">{contact.name}</div>
                    <div className="text-sm text-muted-foreground">{contact.relationship}</div>
                  </div>
                  <a href={`tel:${contact.phone}`} className="text-primary hover:underline">
                    {contact.phone}
                  </a>
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-muted-foreground">
                No emergency contacts added
              </div>
            )}
            <Link href="/user/profile">
              <Button variant="outline" className="w-full mt-2 gap-2">
                Manage Contacts
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockRequests.slice(0, 3).map((request) => (
              <div
                key={request.id}
                className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    request.status === 'completed' 
                      ? 'bg-green-100 text-green-600' 
                      : request.status === 'en_route'
                      ? 'bg-primary/10 text-primary'
                      : 'bg-yellow-100 text-yellow-600'
                  }`}>
                    {request.status === 'completed' ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Ambulance className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{request.emergencyType}</div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(request.requestTime).toLocaleDateString()} at{' '}
                      {new Date(request.requestTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
                <Badge
                  variant={
                    request.status === 'completed' 
                      ? 'default' 
                      : request.status === 'en_route'
                      ? 'secondary'
                      : 'outline'
                  }
                  className={
                    request.status === 'completed'
                      ? 'bg-green-100 text-green-700 hover:bg-green-100'
                      : request.status === 'en_route'
                      ? 'bg-primary/10 text-primary'
                      : ''
                  }
                >
                  {request.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
