'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { 
  AlertCircle, 
  MapPin, 
  Loader2,
  Heart,
  Car,
  Flame,
  Stethoscope,
  Baby,
  Brain,
  Bone,
  Phone,
  CheckCircle2,
  Navigation
} from 'lucide-react'
import { toast } from 'sonner'
import type { Priority, Location } from '@/lib/types'

const EMERGENCY_TYPES = [
  { id: 'cardiac', label: 'Cardiac Emergency', icon: Heart, color: 'text-red-500' },
  { id: 'accident', label: 'Road Accident', icon: Car, color: 'text-orange-500' },
  { id: 'burn', label: 'Burn Injury', icon: Flame, color: 'text-yellow-500' },
  { id: 'breathing', label: 'Breathing Problem', icon: Stethoscope, color: 'text-blue-500' },
  { id: 'pregnancy', label: 'Pregnancy Emergency', icon: Baby, color: 'text-pink-500' },
  { id: 'stroke', label: 'Stroke', icon: Brain, color: 'text-purple-500' },
  { id: 'fracture', label: 'Fracture / Injury', icon: Bone, color: 'text-gray-500' },
  { id: 'other', label: 'Other Emergency', icon: AlertCircle, color: 'text-primary' },
]

const PRIORITIES: { value: Priority; label: string; description: string; color: string }[] = [
  { value: 'critical', label: 'Critical', description: 'Life-threatening, immediate response needed', color: 'border-red-500 bg-red-50' },
  { value: 'high', label: 'High', description: 'Serious condition, urgent care required', color: 'border-orange-500 bg-orange-50' },
  { value: 'medium', label: 'Medium', description: 'Non-critical but needs attention', color: 'border-yellow-500 bg-yellow-50' },
  { value: 'low', label: 'Low', description: 'Minor emergency, can wait briefly', color: 'border-green-500 bg-green-50' },
]

export default function EmergencyPage() {
  const router = useRouter()
  const { user } = useAuth()
  
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [isLocating, setIsLocating] = useState(false)
  const [location, setLocation] = useState<Location | null>(null)
  const [address, setAddress] = useState('')
  
  const [emergencyType, setEmergencyType] = useState('')
  const [priority, setPriority] = useState<Priority>('high')
  const [description, setDescription] = useState('')
  const [patientName, setPatientName] = useState(user?.name || '')
  const [patientPhone, setPatientPhone] = useState(user?.phone || '')

  // Get current location
  const getCurrentLocation = useCallback(() => {
    setIsLocating(true)
    
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser')
      setIsLocating(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const loc: Location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        }
        setLocation(loc)
        setAddress(`${loc.lat.toFixed(6)}, ${loc.lng.toFixed(6)}`)
        setIsLocating(false)
        toast.success('Location captured successfully')
      },
      (error) => {
        console.error('Geolocation error:', error)
        toast.error('Unable to get your location. Please enter manually.')
        setIsLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    )
  }, [])

  useEffect(() => {
    getCurrentLocation()
    if (user?.name) setPatientName(user.name)
    if (user?.phone) setPatientPhone(user.phone)
  }, [getCurrentLocation, user])

  const handleSubmit = async () => {
    if (!location && !address) {
      toast.error('Please provide your location')
      return
    }

    if (!emergencyType) {
      toast.error('Please select emergency type')
      return
    }

    setIsLoading(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))

    toast.success('Emergency request sent! An ambulance has been dispatched.')
    router.push('/user/tracking')
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-10 h-10 text-primary-foreground" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Emergency Request</h1>
        <p className="text-muted-foreground mt-2">
          Request an ambulance immediately. Help is on the way.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= s
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
            </div>
            {s < 3 && (
              <div className={`w-12 h-0.5 mx-1 ${step > s ? 'bg-primary' : 'bg-muted'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Location */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Confirm Your Location
            </CardTitle>
            <CardDescription>
              We need your location to send the nearest ambulance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={getCurrentLocation}
                disabled={isLocating}
                className="gap-2"
              >
                {isLocating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Navigation className="w-4 h-4" />
                )}
                {isLocating ? 'Locating...' : 'Use Current Location'}
              </Button>
              {location && (
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Location captured
                </Badge>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address / Landmark</Label>
              <Textarea
                id="address"
                placeholder="Enter your address or nearby landmark for easy identification"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
              />
            </div>

            {location && (
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">GPS Coordinates</div>
                <div className="font-mono text-sm">
                  {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                </div>
              </div>
            )}

            <Button
              onClick={() => setStep(2)}
              disabled={!location && !address}
              className="w-full"
              size="lg"
            >
              Continue
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Emergency Type */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-primary" />
              Select Emergency Type
            </CardTitle>
            <CardDescription>
              Choose the type of emergency for faster response
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {EMERGENCY_TYPES.map((type) => {
                const Icon = type.icon
                const isSelected = emergencyType === type.id
                return (
                  <button
                    key={type.id}
                    onClick={() => setEmergencyType(type.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-center ${
                      isSelected
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-2 ${type.color}`} />
                    <span className="text-sm font-medium text-foreground">{type.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="space-y-2">
              <Label>Priority Level</Label>
              <RadioGroup value={priority} onValueChange={(v) => setPriority(v as Priority)}>
                <div className="grid gap-2">
                  {PRIORITIES.map((p) => (
                    <label
                      key={p.value}
                      className={`flex items-center space-x-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        priority === p.value ? p.color : 'border-border hover:border-primary/30'
                      }`}
                    >
                      <RadioGroupItem value={p.value} />
                      <div className="flex-1">
                        <div className="font-medium text-foreground">{p.label}</div>
                        <div className="text-sm text-muted-foreground">{p.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Additional Details (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Describe the emergency situation, patient condition, etc."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={!emergencyType}
                className="flex-1"
              >
                Continue
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Patient Info & Confirm */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-primary" />
              Patient Information
            </CardTitle>
            <CardDescription>
              Confirm patient details for the ambulance crew
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Patient Name</Label>
                <Input
                  id="patientName"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter patient name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="patientPhone">Contact Number</Label>
                <Input
                  id="patientPhone"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            {/* Summary */}
            <div className="p-4 bg-muted/50 rounded-lg space-y-3">
              <h4 className="font-semibold text-foreground">Request Summary</h4>
              <div className="grid gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Emergency Type:</span>
                  <span className="font-medium text-foreground">
                    {EMERGENCY_TYPES.find(t => t.id === emergencyType)?.label}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Priority:</span>
                  <Badge
                    variant="outline"
                    className={
                      priority === 'critical' ? 'border-red-500 text-red-500' :
                      priority === 'high' ? 'border-orange-500 text-orange-500' :
                      priority === 'medium' ? 'border-yellow-500 text-yellow-600' :
                      'border-green-500 text-green-500'
                    }
                  >
                    {priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span className="font-medium text-foreground text-right max-w-[200px] truncate">
                    {address || 'GPS Location'}
                  </span>
                </div>
                {user?.bloodGroup && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Blood Group:</span>
                    <Badge variant="outline" className="text-primary border-primary">
                      {user.bloodGroup}
                    </Badge>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                Back
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isLoading || !patientName || !patientPhone}
                className="flex-1 bg-primary hover:bg-primary/90"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Requesting...
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Request Ambulance
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Emergency Hotline */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Need immediate help? Call</p>
            <p className="text-2xl font-bold text-primary">108</p>
          </div>
          <a href="tel:108">
            <Button variant="outline" className="gap-2 border-primary text-primary">
              <Phone className="w-4 h-4" />
              Call Now
            </Button>
          </a>
        </CardContent>
      </Card>
    </div>
  )
}
