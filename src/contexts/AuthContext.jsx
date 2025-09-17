import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading user data
    const savedUser = localStorage.getItem('smartrental-user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate login
    const userData = {
      userId: '1',
      email,
      subscriptionTier: 'starter',
      paymentStatus: 'active',
      isOnboarded: false,
      properties: []
    }
    setUser(userData)
    localStorage.setItem('smartrental-user', JSON.stringify(userData))
    return userData
  }

  const signup = async (email, password) => {
    // Simulate signup
    const userData = {
      userId: '1',
      email,
      subscriptionTier: 'starter',
      paymentStatus: 'active',
      isOnboarded: false,
      properties: []
    }
    setUser(userData)
    localStorage.setItem('smartrental-user', JSON.stringify(userData))
    return userData
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('smartrental-user')
  }

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('smartrental-user', JSON.stringify(updatedUser))
  }

  const completeOnboarding = (subscriptionTier, properties) => {
    const updatedUser = {
      ...user,
      subscriptionTier,
      isOnboarded: true,
      properties
    }
    setUser(updatedUser)
    localStorage.setItem('smartrental-user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    isLoading,
    login,
    signup,
    logout,
    updateUser,
    completeOnboarding
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}