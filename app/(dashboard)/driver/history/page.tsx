'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  History, 
  MapPin, 
  Clock, 
  CheckCircle2,
  Star,
  TrendingUp,
  Navigation
} from 'lucide-react'
import { mockRequests } from '@/lib/mock-data'

export default function DriverHistoryPage() {
  const completedTrips = mockRequests.filter(r => r.status === 'completed')

  const stats = {
    totalTrips: completedTrips.length,
    totalDistance: completedTrips.reduce((acc, t) => acc + (t.distance || 0), 0),
    avgRating: 4.8,
    thisMonth: completedTrips.length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-sidebar-foreground flex items-center gap-2">
          <History className="w-6 h-6 text-primary" />
          Trip History
        </h1>
        <p className="text-sidebar-foreground/70 mt-1">View your completed trips and performance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-sidebar-foreground">{stats.totalTrips}</div>
            <div className="text-sm text-sidebar-foreground/70">Total Trips</div>
          </CardContent>
        </Card>
        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-sidebar-foreground">{stats.totalDistance.toFixed(1)} km</div>
            <div className="text-sm text-sidebar-foreground/70">Total Distance</div>
          </CardContent>
        </Card>
        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-yellow-500 flex items-center justify-center gap-1">
              {stats.avgRating}
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="text-sm text-sidebar-foreground/70">Avg Rating</div>
          </CardContent>
        </Card>
        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-primary">{stats.thisMonth}</div>
            <div className="text-sm text-sidebar-foreground/70">This Month</div>
          </CardContent>
        </Card>
      </div>

      {/* Trip List */}
      <Card className="bg-sidebar-accent border-sidebar-border">
        <CardHeader>
          <CardTitle className="text-sidebar-foreground">Completed Trips</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-sidebar-border">
            {completedTrips.length === 0 ? (
              <div className="p-8 text-center text-sidebar-foreground/70">
                No completed trips yet
              </div>
            ) : (
              completedTrips.map((trip) => (
                <div key={trip.id} className="p-4 hover:bg-sidebar/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                      </div>
                      <div>
                        <div className="font-medium text-sidebar-foreground">{trip.emergencyType}</div>
                        <div className="text-sm text-sidebar-foreground/70 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {trip.pickupAddress.slice(0, 35)}...
                        </div>
                        <div className="text-xs text-sidebar-foreground/50 flex items-center gap-1 mt-1">
                          <Clock className="w-3 h-3" />
                          {new Date(trip.requestTime).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Navigation className="w-4 h-4 text-sidebar-foreground/70" />
                        <span className="font-medium text-sidebar-foreground">{trip.distance} km</span>
                      </div>
                      <Badge className="mt-1 bg-green-500/20 text-green-500 hover:bg-green-500/20">
                        Completed
                      </Badge>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
