'use client'

import { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Ambulance, User, Shield, Loader2, AlertCircle } from 'lucide-react'
import type { UserRole } from '@/lib/types'
import { toast } from 'sonner'

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <LoginForm />
    </Suspense>
  )
}

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { login, isAuthenticated, role: currentRole } = useAuth()
  
  const [selectedRole, setSelectedRole] = useState<UserRole>('user')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  // Set initial role from URL params
  useEffect(() => {
    const roleParam = searchParams.get('role')
    if (roleParam === 'driver' || roleParam === 'admin' || roleParam === 'user') {
      setSelectedRole(roleParam)
    }
  }, [searchParams])

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && currentRole) {
      const redirectPath = currentRole === 'admin' ? '/hospital' : currentRole === 'driver' ? '/driver' : '/user'
      router.push(redirectPath)
    }
  }, [isAuthenticated, currentRole, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const success = await login(email, password, selectedRole)
      
      if (success) {
        toast.success('Login successful!')
        const redirectPath = selectedRole === 'admin' ? '/hospital' : selectedRole === 'driver' ? '/driver' : '/user'
        router.push(redirectPath)
      } else {
        setError('Invalid email or password')
        toast.error('Invalid credentials')
      }
    } catch {
      setError('An error occurred. Please try again.')
      toast.error('Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const demoCredentials = {
    user: { email: 'user@test.com', password: 'password123' },
    driver: { email: 'driver@test.com', password: 'driver123' },
    admin: { email: 'hospital@test.com', password: 'hospital123' },
  }

  const fillDemoCredentials = () => {
    const creds = demoCredentials[selectedRole]
    setEmail(creds.email)
    setPassword(creds.password)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
            <Ambulance className="w-7 h-7 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-foreground">Smart Ambulance</span>
        </Link>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Welcome Back</CardTitle>
            <CardDescription>Sign in to your account to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedRole} onValueChange={(v) => setSelectedRole(v as UserRole)}>
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="user" className="gap-2">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">User</span>
                </TabsTrigger>
                <TabsTrigger value="driver" className="gap-2">
                  <Ambulance className="w-4 h-4" />
                  <span className="hidden sm:inline">Driver</span>
                </TabsTrigger>
                <TabsTrigger value="admin" className="gap-2">
                  <Shield className="w-4 h-4" />
                  <span className="hidden sm:inline">Hospital</span>
                </TabsTrigger>
              </TabsList>

              {['user', 'driver', 'admin'].map((role) => (
                <TabsContent key={role} value={role}>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                      <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        {error}
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <Button type="submit" className="w-full" disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Signing in...
                        </>
                      ) : (
                        'Sign In'
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      onClick={fillDemoCredentials}
                      disabled={isLoading}
                    >
                      Use Demo Credentials
                    </Button>
                  </form>
                </TabsContent>
              ))}
            </Tabs>

            <div className="mt-6 text-center text-sm text-muted-foreground">
              {"Don't have an account? "}
              <Link href="/signup" className="text-primary hover:underline font-medium">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Demo info */}
        <Card className="mt-4 bg-muted/50 border-dashed">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground text-center">
              <strong>Demo Accounts:</strong><br />
              User: user@test.com / password123<br />
              Driver: driver@test.com / driver123<br />
              Hospital: hospital@test.com / hospital123
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
