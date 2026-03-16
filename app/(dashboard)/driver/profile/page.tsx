'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { 
  User, 
  Phone, 
  Mail, 
  Car,
  FileText,
  Star,
  TrendingUp,
  Save,
  Loader2,
  Shield,
  CheckCircle2
} from 'lucide-react'
import { toast } from 'sonner'

export default function DriverProfilePage() {
  const { driver, updateProfile } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  
  const [name, setName] = useState(driver?.name || '')
  const [email, setEmail] = useState(driver?.email || '')
  const [phone, setPhone] = useState(driver?.phone || '')
  const [vehicleNumber, setVehicleNumber] = useState(driver?.vehicleNumber || '')
  const [licenseNumber, setLicenseNumber] = useState(driver?.licenseNumber || '')

  const handleSave = async () => {
    setIsLoading(true)
    try {
      await updateProfile({
        name,
        phone,
        vehicleNumber,
        licenseNumber,
      })
      toast.success('Profile updated successfully!')
    } catch {
      toast.error('Failed to update profile')
    } finally {
      setIsLoading(false)
    }
  }

  const performanceStats = {
    totalTrips: driver?.totalTrips || 156,
    rating: driver?.rating || 4.8,
    responseRate: 95,
    completionRate: 98,
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Avatar className="w-20 h-20">
          <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
            {driver?.name?.charAt(0) || 'D'}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold text-sidebar-foreground">{driver?.name}</h1>
          <p className="text-sidebar-foreground/70">{driver?.vehicleNumber}</p>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="outline" className="text-sidebar-foreground border-sidebar-border">
              <Shield className="w-3 h-3 mr-1" />
              Driver
            </Badge>
            {driver?.isVerified && (
              <Badge className="bg-green-500/20 text-green-500 hover:bg-green-500/20">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Performance Stats */}
      <Card className="bg-sidebar-accent border-sidebar-border">
        <CardHeader>
          <CardTitle className="text-sidebar-foreground flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Performance Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sidebar-foreground/70">Total Trips</span>
                <span className="font-bold text-sidebar-foreground">{performanceStats.totalTrips}</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sidebar-foreground/70">Rating</span>
                <span className="font-bold text-yellow-500 flex items-center gap-1">
                  {performanceStats.rating}
                  <Star className="w-4 h-4 fill-current" />
                </span>
              </div>
              <Progress value={performanceStats.rating * 20} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sidebar-foreground/70">Response Rate</span>
                <span className="font-bold text-sidebar-foreground">{performanceStats.responseRate}%</span>
              </div>
              <Progress value={performanceStats.responseRate} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sidebar-foreground/70">Completion Rate</span>
                <span className="font-bold text-sidebar-foreground">{performanceStats.completionRate}%</span>
              </div>
              <Progress value={performanceStats.completionRate} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <Card className="bg-sidebar-accent border-sidebar-border">
        <CardHeader>
          <CardTitle className="text-sidebar-foreground flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Personal Information
          </CardTitle>
          <CardDescription className="text-sidebar-foreground/70">
            Update your personal details
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sidebar-foreground">Full Name</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="bg-sidebar border-sidebar-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sidebar-foreground">Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                disabled
                className="bg-sidebar border-sidebar-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sidebar-foreground">Phone Number</Label>
              <Input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="bg-sidebar border-sidebar-border"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vehicle Information */}
      <Card className="bg-sidebar-accent border-sidebar-border">
        <CardHeader>
          <CardTitle className="text-sidebar-foreground flex items-center gap-2">
            <Car className="w-5 h-5 text-primary" />
            Vehicle Information
          </CardTitle>
          <CardDescription className="text-sidebar-foreground/70">
            Your ambulance and license details
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sidebar-foreground">Vehicle Number</Label>
              <Input
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                placeholder="TN-01-AB-1234"
                className="bg-sidebar border-sidebar-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sidebar-foreground">Driving License Number</Label>
              <Input
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
                placeholder="DL-123456789"
                className="bg-sidebar border-sidebar-border"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" className="border-sidebar-border text-sidebar-foreground">
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={isLoading} className="gap-2">
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          Save Changes
        </Button>
      </div>
    </div>
  )
}
