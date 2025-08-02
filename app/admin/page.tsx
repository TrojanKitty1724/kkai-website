"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertTriangle } from "lucide-react"
import { AdminDashboard } from "@/components/admin/admin-dashboard"
import { signIn, getCurrentUser } from "@/lib/auth"
import { isSupabaseConfigured } from "@/lib/supabase-client"

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [credentials, setCredentials] = useState({ email: "", password: "" })
  const [isLoading, setIsLoading] = useState(true)
  const [isSigningIn, setIsSigningIn] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    if (!isSupabaseConfigured()) {
      setIsLoading(false)
      return
    }

    try {
      const user = await getCurrentUser()
      setIsAuthenticated(!!user)
    } catch (err) {
      setIsAuthenticated(false)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSigningIn(true)
    setError(null)

    try {
      await signIn(credentials.email, credentials.password)
      setIsAuthenticated(true)
    } catch (err: any) {
      setError(err.message || "Invalid credentials")
    } finally {
      setIsSigningIn(false)
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCredentials({ email: "", password: "" })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex items-center">
          <Loader2 className="h-8 w-8 animate-spin mr-2" />
          <span>Checking authentication...</span>
        </div>
      </div>
    )
  }

  // Show configuration warning if Supabase is not configured
  if (!isSupabaseConfigured()) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center flex items-center justify-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Database Not Configured
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Alert className="border-yellow-500">
              <AlertDescription className="text-yellow-700">
                The admin panel requires Supabase configuration. Please set up your environment variables to access
                admin features.
              </AlertDescription>
            </Alert>

            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800 font-semibold mb-2">Setup Instructions:</p>
              <ol className="text-xs text-blue-700 space-y-1">
                <li>1. Create a Supabase project at supabase.com</li>
                <li>2. Set NEXT_PUBLIC_SUPABASE_URL environment variable</li>
                <li>3. Set NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable</li>
                <li>4. Run the database setup scripts</li>
                <li>5. Create an admin user in Supabase Auth</li>
              </ol>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Admin Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={credentials.email}
                  onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  required
                />
              </div>

              {error && (
                <Alert className="border-red-500">
                  <AlertDescription className="text-red-700">{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={isSigningIn}>
                {isSigningIn ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Signing in...
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </form>

            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800 font-semibold mb-2">Setup Instructions:</p>
              <ol className="text-xs text-blue-700 space-y-1">
                <li>1. Go to your Supabase project dashboard</li>
                <li>2. Navigate to Authentication → Users</li>
                <li>3. Click "Add user" and create an admin account</li>
                <li>4. Use those credentials to login here</li>
              </ol>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return <AdminDashboard onLogout={handleLogout} />
}
