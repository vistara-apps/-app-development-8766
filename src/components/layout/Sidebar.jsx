import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  Home, 
  Building, 
  TrendingUp, 
  Users, 
  BarChart3, 
  Settings,
  X,
  LogOut
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { clsx } from 'clsx'

const navigation = [
  { name: 'Overview', href: '/', icon: Home },
  { name: 'Properties', href: '/properties', icon: Building },
  { name: 'Pricing', href: '/pricing', icon: TrendingUp },
  { name: 'Competitors', href: '/competitors', icon: Users },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
]

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={onClose} />
        </div>
      )}

      {/* Sidebar */}
      <div className={clsx(
        'fixed top-0 left-0 z-50 h-full w-64 bg-surface shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <Home className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-text-primary">SmartRental</span>
            </div>
            <button onClick={onClose} className="lg:hidden">
              <X className="w-5 h-5 text-text-secondary" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) => clsx(
                  'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* User section */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white text-sm font-medium">
                {user?.email?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">
                  {user?.email}
                </p>
                <p className="text-xs text-text-secondary capitalize">
                  {user?.subscriptionTier} plan
                </p>
              </div>
            </div>
            
            <div className="space-y-1">
              <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-text-secondary hover:bg-gray-100 rounded-lg">
                <Settings className="w-4 h-4" />
                Settings
              </button>
              <button 
                onClick={logout}
                className="flex items-center gap-3 w-full px-3 py-2 text-sm text-text-secondary hover:bg-gray-100 rounded-lg"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}