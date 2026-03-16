'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  History, 
  Search, 
  MapPin, 
  Clock, 
  Ambulance,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight
} from 'lucide-react'
import { mockRequests } from '@/lib/mock-data'
import type { RequestStatus } from '@/lib/types'

const statusConfig: Record<RequestStatus, { label: string; color: string; icon: typeof CheckCircle2 }> = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-700', icon: AlertCircle },
  accepted: { label: 'Accepted', color: 'bg-blue-100 text-blue-700', icon: AlertCircle },
  en_route: { label: 'En Route', color: 'bg-primary/10 text-primary', icon: Ambulance },
  arrived: { label: 'Arrived', color: 'bg-green-100 text-green-700', icon: MapPin },
  in_progress: { label: 'In Progress', color: 'bg-purple-100 text-purple-700', icon: AlertCircle },
  completed: { label: 'Completed', color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700', icon: XCircle },
}

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null)

  const filteredRequests = mockRequests.filter(req =>
    req.emergencyType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    req.pickupAddress.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <History className="w-6 h-6 text-primary" />
          Request History
        </h1>
        <p className="text-muted-foreground mt-1">View your past emergency requests</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by emergency type or location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{mockRequests.length}</div>
            <div className="text-sm text-muted-foreground">Total Requests</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {mockRequests.filter(r => r.status === 'completed').length}
            </div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">
              {mockRequests.filter(r => r.status === 'en_route' || r.status === 'pending').length}
            </div>
            <div className="text-sm text-muted-foreground">Active</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">8 min</div>
            <div className="text-sm text-muted-foreground">Avg Response</div>
          </CardContent>
        </Card>
      </div>

      {/* Request List */}
      <Card>
        <CardHeader>
          <CardTitle>All Requests</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {filteredRequests.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                No requests found
              </div>
            ) : (
              filteredRequests.map((request) => {
                const status = statusConfig[request.status]
                const StatusIcon = status.icon
                const isExpanded = selectedRequest === request.id

                return (
                  <div key={request.id}>
                    <button
                      onClick={() => setSelectedRequest(isExpanded ? null : request.id)}
                      className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${status.color}`}>
                          <StatusIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{request.emergencyType}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {request.pickupAddress.length > 30 
                              ? request.pickupAddress.slice(0, 30) + '...'
                              : request.pickupAddress
                            }
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <Badge variant="outline" className={status.color}>
                            {status.label}
                          </Badge>
                          <div className="text-xs text-muted-foreground mt-1">
                            {new Date(request.requestTime).toLocaleDateString()}
                          </div>
                        </div>
                        <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${
                          isExpanded ? 'rotate-90' : ''
                        }`} />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-4 pb-4 pt-0">
                        <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <div className="text-sm text-muted-foreground">Request Time</div>
                              <div className="font-medium text-foreground flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {new Date(request.requestTime).toLocaleString()}
                              </div>
                            </div>
                            {request.completedTime && (
                              <div>
                                <div className="text-sm text-muted-foreground">Completed Time</div>
                                <div className="font-medium text-foreground flex items-center gap-1">
                                  <CheckCircle2 className="w-4 h-4" />
                                  {new Date(request.completedTime).toLocaleString()}
                                </div>
                              </div>
                            )}
                            {request.distance && (
                              <div>
                                <div className="text-sm text-muted-foreground">Distance</div>
                                <div className="font-medium text-foreground">{request.distance} km</div>
                              </div>
                            )}
                            <div>
                              <div className="text-sm text-muted-foreground">Priority</div>
                              <Badge variant="outline" className="capitalize mt-1">
                                {request.priority}
                              </Badge>
                            </div>
                          </div>
                          {request.description && (
                            <div>
                              <div className="text-sm text-muted-foreground">Description</div>
                              <div className="text-foreground">{request.description}</div>
                            </div>
                          )}
                          <div className="flex gap-2 pt-2">
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                            {request.status === 'completed' && (
                              <Button variant="outline" size="sm">
                                Rate Service
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
