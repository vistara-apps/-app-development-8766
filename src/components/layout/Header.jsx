import React from 'react'
import { Menu, Bell, Search } from 'lucide-react'
import Input from '../ui/Input'
import Button from '../ui/Button'

export default function Header({ onMenuClick }) {
  return (
    <header className="bg-surface border-b border-gray-200 px-4 py-3 lg:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onMenuClick}
            className="lg:hidden"
          >
            <Menu className="w-4 h-4" />
          </Button>
          
          <div className="hidden md:block">
            <Input
              placeholder="Search properties, analytics..."
              className="w-80"
              icon={<Search className="w-4 h-4" />}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Bell className="w-4 h-4" />
          </Button>
          
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white text-sm font-medium">
            U
          </div>
        </div>
      </div>
    </header>
  )
}