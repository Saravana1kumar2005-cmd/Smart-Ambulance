'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Ambulance,
  Users,
  MapPin,
  Phone,
  MessageSquare,
  Navigation,
  Settings,
  Plus,
  Search,
  Filter
} from 'lucide-react'
import { mockAmbulances, mockDrivers, mockHospitals } from '@/lib/mock-data'
import type { Ambulance as AmbulanceType, Driver } from '@/lib/types'

// Mock hospital data
const currentHospital = mockHospitals[0]

export default function HospitalAmbulances() {
  const [ambulances, setAmbulances] = useState<AmbulanceType[]>([])
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedAmbulance, setSelectedAmbulance] = useState<AmbulanceType | null>(null)
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false)

  useEffect(() => {
    // Filter ambulances for this hospital
    const hospitalAmbulances = mockAmbulances.filter(amb => amb.hospitalId === currentHospital.id)
    setAmbulances(hospitalAmbulances)

    // Get all available drivers (could be assigned to any hospital)
    setDrivers(mockDrivers)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800'
      case 'busy': return 'bg-red-100 text-red-800'
      case 'offline': return 'bg-gray-100 text-gray-800'
      default: return 'bg-blue-100 text-blue-800'
    }
  }

  const filteredAmbulances = ambulances.filter(ambulance => {
    const matchesSearch = ambulance.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ambulance.driver?.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || ambulance.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleAssignDriver = (ambulanceId: string, driverId: string) => {
    setAmbulances(prev => prev.map(amb =>
      amb.id === ambulanceId
        ? { ...amb, driverId, driver: drivers.find(d => d.id === driverId) || undefined }
        : amb
    ))
    setIsAssignDialogOpen(false)
    setSelectedAmbulance(null)
  }

  const handleUnassignDriver = (ambulanceId: string) => {
    setAmbulances(prev => prev.map(amb =>
      amb.id === ambulanceId
        ? { ...amb, driverId: undefined, driver: undefined }
        : amb
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Ambulance Fleet</h1>
          <p className="text-gray-600 mt-1">Manage your hospital's ambulance fleet and drivers</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Ambulance
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search ambulances or drivers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="busy">Busy</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Ambulance Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAmbulances.map((ambulance) => {
          const driver = drivers.find(d => d.id === ambulance.driverId)

          return (
            <Card key={ambulance.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{ambulance.vehicleNumber}</CardTitle>
                    <CardDescription className="capitalize">{ambulance.type} Ambulance</CardDescription>
                  </div>
                  <Badge className={getStatusColor(ambulance.status)}>
                    {ambulance.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Driver Info */}
                {driver ? (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Avatar>
                      <AvatarFallback>{driver.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">{driver.name}</p>
                      <p className="text-sm text-gray-500">{driver.phone}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < Math.floor(driver.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 ml-1">{driver.rating}</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleUnassignDriver(ambulance.id)}
                    >
                      Unassign
                    </Button>
                  </div>
                ) : (
                  <div className="text-center p-4 border-2 border-dashed border-gray-300 rounded-lg">
                    <Users className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500 mb-2">No driver assigned</p>
                    <Button
                      size="sm"
                      onClick={() => {
                        setSelectedAmbulance(ambulance)
                        setIsAssignDialogOpen(true)
                      }}
                    >
                      Assign Driver
                    </Button>
                  </div>
                )}

                {/* Equipment */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Equipment</h4>
                  <div className="flex flex-wrap gap-1">
                    {ambulance.equipment.map((item, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Capacity */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Capacity:</span>
                  <span className="font-medium">{ambulance.capacity} patients</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Navigation className="h-4 w-4 mr-1" />
                    Track
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <MessageSquare className="h-4 w-4 mr-1" />
                    Message
                  </Button>
                  <Button size="sm" variant="outline">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Assign Driver Dialog */}
      <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Driver to Ambulance</DialogTitle>
            <DialogDescription>
              Select a driver to assign to {selectedAmbulance?.vehicleNumber}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="driver-select">Available Drivers</Label>
              <Select onValueChange={(driverId) => selectedAmbulance && handleAssignDriver(selectedAmbulance.id, driverId)}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a driver" />
                </SelectTrigger>
                <SelectContent>
                  {drivers.filter(d => d.status === 'available' || d.status === 'offline').map((driver) => (
                    <SelectItem key={driver.id} value={driver.id}>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {driver.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <span>{driver.name}</span>
                          <span className="text-gray-500 ml-2">({driver.vehicleNumber})</span>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}