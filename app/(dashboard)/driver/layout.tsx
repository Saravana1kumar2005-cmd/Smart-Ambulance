'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { 
  Ambulance, 
  Home, 
  Navigation, 
  History,
  User, 
  Bell,
  LogOut,
  Menu,
  X,
  Circle
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/driver', label: 'Dashboard', icon: Home },
  { href: '/driver/navigation', label: 'Navigation', icon: Navigation },
  { href: '/driver/history', label: 'Trip History', icon: History },
  { href: '/driver/profile', label: 'Profile', icon: User },
]

export default function DriverLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { driver, isAuthenticated, isLoading, logout, role } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || role !== 'driver')) {
      router.push('/login?role=driver')
    }
  }, [isLoading, isAuthenticated, role, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse flex items-center gap-2">
          <Ambulance className="w-8 h-8 text-primary" />
          <span className="text-lg font-medium text-muted-foreground">Loading...</span>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || role !== 'driver') {
    return null
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const statusColors = {
    available: 'bg-green-500',
    busy: 'bg-yellow-500',
    offline: 'bg-gray-500',
  }

  return (
    <div className="min-h-screen bg-sidebar">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-sidebar border-b border-sidebar-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/driver" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-sidebar-primary rounded-lg flex items-center justify-center">
                <Ambulance className="w-6 h-6 text-sidebar-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-sidebar-foreground hidden sm:block">Driver Portal</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? 'secondary' : 'ghost'}
                    size="sm"
                    className={cn(
                      'gap-2 text-sidebar-foreground hover:text-sidebar-foreground',
                      isActive && 'bg-sidebar-accent text-sidebar-accent-foreground'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </nav>

          {/* Status & User Menu */}
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                'border-0 text-white',
                statusColors[driver?.status || 'offline']
              )}
            >
              <Circle className="w-2 h-2 mr-1 fill-current" />
              {driver?.status?.charAt(0).toUpperCase()}{driver?.status?.slice(1)}
            </Badge>

            <Button variant="ghost" size="icon" className="relative text-sidebar-foreground">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 text-sidebar-foreground">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground">
                      {driver?.name?.charAt(0) || 'D'}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:block">{driver?.name?.split(' ')[0]}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span>{driver?.name}</span>
                    <span className="text-xs text-muted-foreground font-normal">{driver?.vehicleNumber}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/driver/profile" className="cursor-pointer">
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-sidebar-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden border-t border-sidebar-border bg-sidebar p-4">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                    <Button
                      variant={isActive ? 'secondary' : 'ghost'}
                      className={cn(
                        'w-full justify-start gap-2 text-sidebar-foreground',
                        isActive && 'bg-sidebar-accent text-sidebar-accent-foreground'
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Button>
                  </Link>
                )
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  )
}
