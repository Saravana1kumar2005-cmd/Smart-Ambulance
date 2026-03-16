'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  MessageSquare,
  Send,
  Phone,
  Ambulance,
  User,
  Building2,
  Clock
} from 'lucide-react'
import { mockDrivers, mockAmbulances, mockHospitals } from '@/lib/mock-data'
import type { Driver, Ambulance as AmbulanceType } from '@/lib/types'

// Mock hospital data
const currentHospital = mockHospitals[0]

// Mock messages data
const mockMessages = [
  {
    id: 'msg-1',
    from: 'driver-1',
    fromName: 'Suresh Kumar',
    fromRole: 'driver',
    to: 'hospital-1',
    toName: 'Apollo Hospitals',
    toRole: 'hospital',
    message: 'Patient picked up successfully. Heading to hospital with cardiac emergency case.',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    isRead: false,
    ambulanceId: 'amb-1'
  },
  {
    id: 'msg-2',
    from: 'hospital-1',
    fromName: 'Apollo Hospitals',
    fromRole: 'hospital',
    to: 'driver-1',
    toName: 'Suresh Kumar',
    toRole: 'driver',
    message: 'Please prepare for ICU admission. Patient has severe chest pain and irregular heartbeat.',
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    isRead: true,
    ambulanceId: 'amb-1'
  },
  {
    id: 'msg-3',
    from: 'driver-2',
    fromName: 'Ramesh Babu',
    fromRole: 'driver',
    to: 'hospital-1',
    toName: 'Apollo Hospitals',
    toRole: 'hospital',
    message: 'Arrived at emergency entrance. Patient is conscious but in pain.',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    isRead: false,
    ambulanceId: 'amb-2'
  },
]

export default function HospitalMessages() {
  const [messages, setMessages] = useState(mockMessages)
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')
  const [conversations, setConversations] = useState<any[]>([])

  useEffect(() => {
    // Group messages by conversation (driver-hospital pairs)
    const conversationMap = new Map()

    messages.forEach(msg => {
      const conversationId = msg.ambulanceId || msg.from
      if (!conversationMap.has(conversationId)) {
        const ambulance = mockAmbulances.find(a => a.id === msg.ambulanceId)
        const driver = mockDrivers.find(d => d.id === msg.from) || mockDrivers.find(d => d.id === msg.to)

        conversationMap.set(conversationId, {
          id: conversationId,
          driver: driver,
          ambulance: ambulance,
          lastMessage: msg,
          unreadCount: msg.isRead ? 0 : 1
        })
      } else {
        const conv = conversationMap.get(conversationId)
        if (!msg.isRead && msg.to === currentHospital.id) {
          conv.unreadCount += 1
        }
        if (msg.timestamp > conv.lastMessage.timestamp) {
          conv.lastMessage = msg
        }
      }
    })

    setConversations(Array.from(conversationMap.values()))
  }, [messages])

  const selectedConv = conversations.find(c => c.id === selectedConversation)
  const conversationMessages = selectedConversation
    ? messages.filter(msg =>
        (msg.from === selectedConversation || msg.to === selectedConversation) &&
        (msg.ambulanceId === selectedConversation || msg.from === selectedConversation.split('-')[1])
      ).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
    : []

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    const newMsg = {
      id: `msg-${Date.now()}`,
      from: currentHospital.id,
      fromName: currentHospital.name,
      fromRole: 'hospital',
      to: selectedConv?.driver?.id || selectedConversation,
      toName: selectedConv?.driver?.name || 'Driver',
      toRole: 'driver',
      message: newMessage,
      timestamp: new Date(),
      isRead: false,
      ambulanceId: selectedConv?.ambulance?.id
    }

    setMessages(prev => [...prev, newMsg])
    setNewMessage('')
  }

  const markAsRead = (conversationId: string) => {
    setMessages(prev => prev.map(msg =>
      msg.to === currentHospital.id && !msg.isRead &&
      (msg.ambulanceId === conversationId || msg.from === conversationId)
        ? { ...msg, isRead: true }
        : msg
    ))
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
        <p className="text-gray-600 mt-1">Communicate with ambulance drivers and coordinate patient care</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Conversations
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[500px]">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
                    selectedConversation === conv.id ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                  onClick={() => {
                    setSelectedConversation(conv.id)
                    markAsRead(conv.id)
                  }}
                >
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarFallback>
                        {conv.driver?.name.split(' ').map(n => n[0]).join('') || 'D'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium truncate">{conv.driver?.name || 'Unknown Driver'}</p>
                        <span className="text-xs text-gray-500">
                          {formatTime(conv.lastMessage.timestamp)}
                        </span>
                      </div>
                      {conv.ambulance && (
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Ambulance className="h-3 w-3" />
                          {conv.ambulance.vehicleNumber}
                        </p>
                      )}
                      <p className="text-sm text-gray-600 truncate mt-1">
                        {conv.lastMessage.message}
                      </p>
                      {conv.unreadCount > 0 && (
                        <Badge className="mt-2 bg-red-100 text-red-800">
                          {conv.unreadCount} new
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2">
          {selectedConversation ? (
            <>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {selectedConv?.driver?.name.split(' ').map(n => n[0]).join('') || 'D'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{selectedConv?.driver?.name || 'Driver'}</CardTitle>
                    {selectedConv?.ambulance && (
                      <CardDescription className="flex items-center gap-1">
                        <Ambulance className="h-4 w-4" />
                        {selectedConv.ambulance.vehicleNumber}
                      </CardDescription>
                    )}
                  </div>
                  <div className="ml-auto flex gap-2">
                    <Button size="sm" variant="outline">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col h-[450px]">
                {/* Messages */}
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-4">
                    {conversationMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.from === currentHospital.id ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[70%] rounded-lg p-3 ${
                            msg.from === currentHospital.id
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            {msg.fromRole === 'hospital' ? (
                              <Building2 className="h-3 w-3" />
                            ) : (
                              <User className="h-3 w-3" />
                            )}
                            <span className="text-xs opacity-75">
                              {msg.fromName} • {formatTime(msg.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="flex gap-2 mt-4 pt-4 border-t">
                  <Input
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}