'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { 
  Ambulance, 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  Star,
  Navigation,
  Send,
  CheckCircle2,
  Circle
} from 'lucide-react'
import { mockDrivers, mockAmbulances } from '@/lib/mock-data'

// Simulated active request data
const activeRequest = {
  id: 'req-active',
  status: 'en_route' as const,
  eta: 8,
  distance: 3.2,
  driver: mockDrivers[1],
  ambulance: mockAmbulances[1],
  userLocation: { lat: 13.0500, lng: 80.2500 },
  ambulanceLocation: { lat: 13.0600, lng: 80.2600 },
}

const statusSteps = [
  { id: 'accepted', label: 'Request Accepted', time: '2 min ago' },
  { id: 'en_route', label: 'Ambulance Dispatched', time: '1 min ago' },
  { id: 'arrived', label: 'Ambulance Arrived', time: null },
  { id: 'completed', label: 'Trip Completed', time: null },
]

export default function TrackingPage() {
  const [eta, setEta] = useState(activeRequest.eta)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { id: 1, sender: 'driver', text: 'I am on my way. Please stay calm.', time: '1 min ago' },
    { id: 2, sender: 'user', text: 'Thank you. We are at the main entrance.', time: 'Just now' },
  ])

  // Simulate ETA countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setEta(prev => Math.max(0, prev - 0.1))
    }, 6000) // Update every 6 seconds
    return () => clearInterval(interval)
  }, [])

  const sendMessage = () => {
    if (!message.trim()) return
    setMessages(prev => [...prev, {
      id: prev.length + 1,
      sender: 'user',
      text: message,
      time: 'Just now'
    }])
    setMessage('')
  }

  const currentStepIndex = statusSteps.findIndex(s => s.id === activeRequest.status)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Live Tracking</h1>
          <p className="text-muted-foreground">Your ambulance is on the way</p>
        </div>
        <Badge className="bg-primary text-primary-foreground animate-pulse">
          <Circle className="w-2 h-2 mr-1 fill-current" />
          Live
        </Badge>
      </div>

      {/* Map Placeholder */}
      <Card className="overflow-hidden">
        <div className="relative h-64 md:h-80 bg-muted">
          {/* Simulated Map View */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary/20 to-primary/10">
            <div className="text-center">
              <div className="relative">
                {/* User Location Marker */}
                <div className="absolute -left-20 -top-10">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center shadow-lg">
                    <MapPin className="w-5 h-5 text-secondary-foreground" />
                  </div>
                  <div className="text-xs mt-1 text-muted-foreground">Your Location</div>
                </div>
                
                {/* Ambulance Marker */}
                <div className="animate-bounce">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                    <Ambulance className="w-7 h-7 text-primary-foreground" />
                  </div>
                </div>

                {/* Route Line */}
                <div className="absolute top-1/2 -left-16 w-16 h-0.5 bg-primary/50 -z-10" />
              </div>
            </div>
          </div>

          {/* ETA Overlay */}
          <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <div className="text-sm text-muted-foreground">Estimated Arrival</div>
            <div className="text-2xl font-bold text-primary">{Math.ceil(eta)} min</div>
          </div>

          {/* Distance Overlay */}
          <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <div className="text-sm text-muted-foreground">Distance</div>
            <div className="text-lg font-semibold text-foreground">{activeRequest.distance} km</div>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Driver Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Ambulance className="w-5 h-5 text-primary" />
              Driver Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                  {activeRequest.driver.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="font-semibold text-lg text-foreground">{activeRequest.driver.name}</div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm">{activeRequest.driver.rating}</span>
                  <span className="text-muted-foreground text-sm">({activeRequest.driver.totalTrips} trips)</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Vehicle Number</span>
                <span className="font-mono font-medium text-foreground">{activeRequest.ambulance.vehicleNumber}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Ambulance Type</span>
                <Badge variant="outline" className="capitalize">{activeRequest.ambulance.type}</Badge>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Equipment</span>
                <span className="text-foreground text-right">{activeRequest.ambulance.equipment.slice(0, 2).join(', ')}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <a href={`tel:${activeRequest.driver.phone}`} className="flex-1">
                <Button variant="outline" className="w-full gap-2">
                  <Phone className="w-4 h-4" />
                  Call Driver
                </Button>
              </a>
              <Button variant="outline" className="gap-2">
                <Navigation className="w-4 h-4" />
                Navigate
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Status Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Status Updates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {statusSteps.map((step, index) => {
                const isCompleted = index <= currentStepIndex
                const isCurrent = index === currentStepIndex
                return (
                  <div key={step.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isCompleted 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </div>
                      {index < statusSteps.length - 1 && (
                        <div className={`w-0.5 h-8 ${isCompleted ? 'bg-primary' : 'bg-muted'}`} />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className={`font-medium ${isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {step.label}
                        {isCurrent && (
                          <Badge variant="secondary" className="ml-2 bg-primary/10 text-primary">
                            Current
                          </Badge>
                        )}
                      </div>
                      {step.time && (
                        <div className="text-sm text-muted-foreground">{step.time}</div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chat Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            Chat with Driver
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48 overflow-y-auto space-y-3 mb-4 p-3 bg-muted/30 rounded-lg">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p className={`text-xs mt-1 ${
                    msg.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                  }`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <Button onClick={sendMessage} size="icon">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
