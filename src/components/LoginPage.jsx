import React, { useState } from 'react'
import { LogIn, Home, TrendingUp, DollarSign } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from './ui/Button'
import Input from './ui/Input'
import Card from './ui/Card'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login, signup } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      if (isLogin) {
        await login(email, password)
      } else {
        await signup(email, password)
      }
    } catch (error) {
      console.error('Authentication error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side - Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-accent p-xl items-center justify-center">
        <div className="max-w-md text-white">
          <div className="flex items-center gap-3 mb-8">
            <Home className="w-8 h-8" />
            <h1 className="text-3xl font-bold">SmartRental Pro</h1>
          </div>
          
          <h2 className="text-4xl font-bold mb-6 leading-tight">
            Maximize Your Rental Income with AI
          </h2>
          
          <p className="text-xl mb-8 opacity-90">
            Dynamic pricing, competitor analysis, and portfolio optimization powered by artificial intelligence.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5" />
              <span>AI-powered dynamic pricing</span>
            </div>
            <div className="flex items-center gap-3">
              <DollarSign className="w-5 h-5" />
              <span>Automated competitor benchmarking</span>
            </div>
            <div className="flex items-center gap-3">
              <Home className="w-5 h-5" />
              <span>Portfolio performance analytics</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Auth form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <Home className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-text-primary">SmartRental Pro</h1>
          </div>

          <Card className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold text-text-primary mb-2">
                {isLogin ? 'Welcome back' : 'Get started'}
              </h2>
              <p className="text-text-secondary">
                {isLogin ? 'Sign in to your account' : 'Create your account'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    {isLogin ? 'Signing in...' : 'Creating account...'}
                  </div>
                ) : (
                  <>
                    <LogIn className="w-4 h-4 mr-2" />
                    {isLogin ? 'Sign in' : 'Create account'}
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-text-secondary">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-primary hover:underline font-medium"
                >
                  {isLogin ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}