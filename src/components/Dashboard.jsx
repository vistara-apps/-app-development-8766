import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './layout/Sidebar'
import Header from './layout/Header'
import OverviewPage from './pages/OverviewPage'
import PropertiesPage from './pages/PropertiesPage'
import PricingPage from './pages/PricingPage'
import CompetitorsPage from './pages/CompetitorsPage'
import AnalyticsPage from './pages/AnalyticsPage'

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="lg:pl-64">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="p-4 lg:p-6">
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/competitors" element={<CompetitorsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}