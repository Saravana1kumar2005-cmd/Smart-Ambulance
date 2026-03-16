'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Navigation, 
  MapPin, 
  Clock, 
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  Circle,
  AlertTriangle,
  User,
  Heart,
  Building2
} from 'lucide-react'
import { toast } from 'sonner'

// Simulated active trip
const activeTrip = {
  id: 'trip-1',
  patient: {
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    bloodGroup: 'O+',
    allergies: ['Penicillin'],
    medicalNotes: 'Diabetic patient',
  },
  location: {
    address: '789 Emergency Lane, Anna Nagar, Chennai',
    lat: 13.0700,
    lng: 80.2900,
  },
  emergencyType: 'Heart Attack',
  priority: 'critical',
  description: 'Elderly patient with severe chest pain, age 65',
  status: 'en_route',
  distance: 2.5,
  eta: 6,
}

const tripStatuses = [
  { id: 'accepted', label: 'Request Accepted' },
  { id: 'en_route', label: 'En Route to Patient' },
  { id: 'arrived', label: 'Arrived at Location' },
  { id: 'in_progress', label: 'Patient Picked Up' },
  { id: 'completed', label: 'Trip Completed' },
]

export default function DriverNavigationPage() {
  const [currentStatus, setCurrentStatus] = useState('en_route')
  const [eta, setEta] = useState(activeTrip.eta)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { id: 1, sender: 'patient', text: 'We are waiting at the main entrance.', time: '2 min ago' },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setEta(prev => Math.max(0, prev - 0.1))
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const updateStatus = (newStatus: string) => {
    setCurrentStatus(newStatus)
    const statusLabel = tripStatuses.find(s => s.id === newStatus)?.label
    toast.success(`Status updated: ${statusLabel}`)
  }

  const sendMessage = () => {
    if (!message.trim()) return
    setMessages(prev => [...prev, {
      id: prev.length + 1,
      sender: 'driver',
      text: message,
      time: 'Just now'
    }])
    setMessage('')
  }

  const currentStatusIndex = tripStatuses.findIndex(s => s.id === currentStatus)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-sidebar-foreground">Active Trip</h1>
          <p className="text-sidebar-foreground/70">Navigate to patient location</p>
        </div>
        <Badge className="bg-red-500 text-white animate-pulse">
          <AlertTriangle className="w-3 h-3 mr-1" />
          {activeTrip.priority.toUpperCase()}
        </Badge>
      </div>

      {/* Map Area */}
      <Card className="overflow-hidden bg-sidebar-accent border-sidebar-border">
        <div className="relative h-64 md:h-80 bg-gradient-to-br from-secondary/20 to-primary/10">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="relative">
                {/* Patient Location */}
                <div className="absolute -right-24 -top-8">
                  <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-xs mt-1 text-sidebar-foreground/70">Patient</div>
                </div>
                
                {/* Driver/Ambulance */}
                <div className="animate-bounce">
                  <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg">
                    <Navigation className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="text-xs mt-1 text-sidebar-foreground/70">You</div>
                </div>

                {/* Route Line */}
                <div className="absolute top-1/2 left-10 w-20 h-0.5 bg-primary/50 -z-10 rotate-[-15deg]" />
              </div>
            </div>
          </div>

          {/* ETA Overlay */}
          <div className="absolute top-4 right-4 bg-sidebar/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <div className="text-sm text-sidebar-foreground/70">ETA</div>
            <div className="text-2xl font-bold text-primary">{Math.ceil(eta)} min</div>
          </div>

          {/* Distance */}
          <div className="absolute bottom-4 left-4 bg-sidebar/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <div className="text-sm text-sidebar-foreground/70">Distance</div>
            <div className="text-lg font-semibold text-sidebar-foreground">{activeTrip.distance} km</div>
          </div>

          {/* Open in Maps Button */}
          <div className="absolute bottom-4 right-4">
            <Button className="gap-2 shadow-lg">
              <Navigation className="w-4 h-4" />
              Open in Maps
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Patient Details */}
        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardHeader>
            <CardTitle className="text-sidebar-foreground flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              Patient Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-primary">{activeTrip.patient.name.charAt(0)}</span>
              </div>
              <div>
                <div className="font-semibold text-lg text-sidebar-foreground">{activeTrip.patient.name}</div>
                <div className="text-sidebar-foreground/70">{activeTrip.patient.phone}</div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-sidebar-border">
                <span className="text-sidebar-foreground/70">Emergency</span>
                <span className="font-medium text-sidebar-foreground">{activeTrip.emergencyType}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-sidebar-border">
                <span className="text-sidebar-foreground/70">Blood Group</span>
                <Badge variant="outline" className="text-primary border-primary">
                  {activeTrip.patient.bloodGroup}
                </Badge>
              </div>
              <div className="flex justify-between py-2 border-b border-sidebar-border">
                <span className="text-sidebar-foreground/70">Allergies</span>
                <span className="text-sidebar-foreground">
                  {activeTrip.patient.allergies.join(', ') || 'None'}
                </span>
              </div>
              <div className="py-2">
                <span className="text-sidebar-foreground/70 block mb-1">Medical Notes</span>
                <span className="text-sidebar-foreground">{activeTrip.patient.medicalNotes}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <a href={`tel:${activeTrip.patient.phone}`} className="flex-1">
                <Button variant="outline" className="w-full gap-2">
                  <Phone className="w-4 h-4" />
                  Call Patient
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Hospital Communication */}
        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardHeader>
            <CardTitle className="text-sidebar-foreground flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              Hospital Communication
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-sidebar rounded-lg border border-sidebar-border">
              <div className="flex items-center gap-3 mb-2">
                <Building2 className="w-4 h-4 text-primary" />
                <span className="font-medium text-sidebar-foreground">Apollo Hospitals</span>
              </div>
              <p className="text-sm text-sidebar-foreground/70">
                Prepare for ICU admission. Patient has severe chest pain and irregular heartbeat.
              </p>
              <p className="text-xs text-sidebar-foreground/50 mt-1">5 min ago</p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                <MessageCircle className="w-4 h-4 mr-1" />
                Message Hospital
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <Phone className="w-4 h-4 mr-1" />
                Call Hospital
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Trip Status */}
        <Card className="bg-sidebar-accent border-sidebar-border">
          <CardHeader>
            <CardTitle className="text-sidebar-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Trip Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tripStatuses.map((status, index) => {
                const isCompleted = index <= currentStatusIndex
                const isCurrent = index === currentStatusIndex
                const isNext = index === currentStatusIndex + 1

                return (
                  <button
                    key={status.id}
                    onClick={() => isNext && updateStatus(status.id)}
                    disabled={!isNext}
                    className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors ${
                      isCurrent 
                        ? 'bg-primary/20 border border-primary' 
                        : isNext
                        ? 'bg-sidebar border border-sidebar-border hover:border-primary cursor-pointer'
                        : 'bg-sidebar border border-sidebar-border'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isCompleted 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-sidebar-border text-sidebar-foreground/50'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </div>
                    <span className={`font-medium ${
                      isCompleted ? 'text-sidebar-foreground' : 'text-sidebar-foreground/50'
                    }`}>
                      {status.label}
                    </span>
                    {isCurrent && (
                      <Badge className="ml-auto bg-primary text-primary-foreground">
                        Current
                      </Badge>
                    )}
                    {isNext && (
                      <Badge variant="outline" className="ml-auto">
                        Tap to Update
                      </Badge>
                    )}
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pickup Location */}
      <Card className="bg-sidebar-accent border-sidebar-border">
        <CardHeader>
          <CardTitle className="text-sidebar-foreground flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Pickup Location
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-4 p-4 bg-sidebar rounded-lg border border-sidebar-border">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-sidebar-foreground">{activeTrip.location.address}</div>
              <div className="text-sm text-sidebar-foreground/70 mt-1">
                {activeTrip.description}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chat */}
      <Card className="bg-sidebar-accent border-sidebar-border">
        <CardHeader>
          <CardTitle className="text-sidebar-foreground flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            Chat with Patient
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-40 overflow-y-auto space-y-3 mb-4 p-3 bg-sidebar rounded-lg border border-sidebar-border">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'driver' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    msg.sender === 'driver'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-sidebar-border text-sidebar-foreground'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p className={`text-xs mt-1 ${
                    msg.sender === 'driver' ? 'text-primary-foreground/70' : 'text-sidebar-foreground/50'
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
              className="bg-sidebar border-sidebar-border"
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
