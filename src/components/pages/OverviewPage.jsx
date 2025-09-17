import React, { useEffect } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Building,
  Target,
  AlertCircle
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useData } from '../../contexts/DataContext'
import Card from '../ui/Card'
import Chart from '../ui/Chart'

export default function OverviewPage() {
  const { user } = useAuth()
  const { pricingRecommendations, generatePricingRecommendation } = useData()

  // Generate recommendations for all properties
  useEffect(() => {
    if (user?.properties) {
      user.properties.forEach(property => {
        if (!pricingRecommendations[property.propertyId]) {
          generatePricingRecommendation(property)
        }
      })
    }
  }, [user?.properties, pricingRecommendations, generatePricingRecommendation])

  const calculateStats = () => {
    if (!user?.properties?.length) return null

    const totalProperties = user.properties.length
    const totalCurrentRent = user.properties.reduce((sum, p) => sum + p.currentRent, 0)
    const totalOptimalRent = user.properties.reduce((sum, p) => {
      const rec = pricingRecommendations[p.propertyId]
      return sum + (rec?.optimalRent || p.currentRent)
    }, 0)
    
    const potentialIncrease = totalOptimalRent - totalCurrentRent
    const avgOccupancy = 92 // Mock data

    return {
      totalProperties,
      totalCurrentRent,
      totalOptimalRent,
      potentialIncrease,
      avgOccupancy
    }
  }

  const stats = calculateStats()

  const chartData = [
    { month: 'Jan', current: 4200, optimal: 4400 },
    { month: 'Feb', current: 4200, optimal: 4450 },
    { month: 'Mar', current: 4300, optimal: 4500 },
    { month: 'Apr', current: 4300, optimal: 4600 },
    { month: 'May', current: 4400, optimal: 4700 },
    { month: 'Jun', current: 4400, optimal: 4750 },
  ]

  if (!user?.properties?.length) {
    return (
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-text-primary mb-8">Portfolio Overview</h1>
        
        <Card className="p-8 text-center">
          <Building className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Properties Yet</h2>
          <p className="text-text-secondary mb-4">
            Add your first property to start getting AI-powered pricing recommendations.
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Portfolio Overview</h1>
        <p className="text-text-secondary">
          Welcome back! Here's how your properties are performing.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Properties</p>
              <p className="text-2xl font-bold text-text-primary">{stats?.totalProperties}</p>
            </div>
            <Building className="w-8 h-8 text-primary" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Monthly Revenue</p>
              <p className="text-2xl font-bold text-text-primary">
                ${stats?.totalCurrentRent?.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Potential Increase</p>
              <p className="text-2xl font-bold text-text-primary">
                ${stats?.potentialIncrease?.toLocaleString()}
              </p>
              <p className="text-xs text-accent">
                +{((stats?.potentialIncrease / stats?.totalCurrentRent) * 100).toFixed(1)}%
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg Occupancy</p>
              <p className="text-2xl font-bold text-text-primary">{stats?.avgOccupancy}%</p>
            </div>
            <Target className="w-8 h-8 text-primary" />
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Trend Chart */}
        <Card className="lg:col-span-2 p-6">
          <h3 className="text-lg font-semibold mb-4">Revenue Optimization Opportunity</h3>
          <Chart data={chartData} type="line" />
        </Card>

        {/* Recent Recommendations */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Recommendations</h3>
          <div className="space-y-4">
            {user.properties.slice(0, 3).map((property) => {
              const rec = pricingRecommendations[property.propertyId]
              if (!rec) return null

              return (
                <div key={property.propertyId} className="p-3 bg-gray-50 rounded-lg">
                  <p className="font-medium text-sm truncate">{property.address}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-text-secondary">
                      ${property.currentRent} → ${rec.optimalRent}
                    </span>
                    <span className={`text-xs flex items-center gap-1 ${
                      rec.adjustment > 0 ? 'text-accent' : 'text-red-500'
                    }`}>
                      {rec.adjustment > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {rec.adjustmentPercentage}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Alerts */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-semibold">Market Alerts</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
            <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium">High Demand Detected</p>
              <p className="text-xs text-text-secondary">
                Market demand in your area has increased by 15%. Consider reviewing pricing for optimal revenue.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
            <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium">New Competitor Listings</p>
              <p className="text-xs text-text-secondary">
                3 new similar properties listed this week. Monitor pricing to stay competitive.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}