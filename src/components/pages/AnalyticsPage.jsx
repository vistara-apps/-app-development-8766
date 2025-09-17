import React from 'react'
import { TrendingUp, DollarSign, Calendar, Target } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import Card from '../ui/Card'
import Chart from '../ui/Chart'

export default function AnalyticsPage() {
  const { user } = useAuth()

  // Mock analytics data
  const revenueData = [
    { month: 'Jan', revenue: 4200, occupancy: 95 },
    { month: 'Feb', revenue: 4180, occupancy: 92 },
    { month: 'Mar', revenue: 4350, occupancy: 97 },
    { month: 'Apr', revenue: 4400, occupancy: 94 },
    { month: 'May', revenue: 4500, occupancy: 96 },
    { month: 'Jun', revenue: 4650, occupancy: 98 },
  ]

  const performanceMetrics = [
    { property: '123 Main St', revenue: 2400, occupancy: 98, avgDaysVacant: 3 },
    { property: '456 Oak Ave', revenue: 1800, occupancy: 95, avgDaysVacant: 8 },
    { property: '789 Pine Rd', revenue: 2200, occupancy: 92, avgDaysVacant: 12 },
  ]

  const marketTrends = [
    { metric: 'Average Rent Growth', value: '+4.2%', trend: 'up' },
    { metric: 'Market Vacancy Rate', value: '3.1%', trend: 'down' },
    { metric: 'Days on Market', value: '18 days', trend: 'stable' },
    { metric: 'Rental Demand Index', value: '87/100', trend: 'up' },
  ]

  if (!user?.properties?.length) {
    return (
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-text-primary mb-8">Analytics & Reports</h1>
        
        <Card className="p-8 text-center">
          <TrendingUp className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Data Available</h2>
          <p className="text-text-secondary">
            Add properties to view detailed analytics and performance metrics.
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Analytics & Reports</h1>
        <p className="text-text-secondary">
          Deep insights into your portfolio performance and market trends
        </p>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text-secondary">Total Revenue</h3>
            <DollarSign className="w-5 h-5 text-accent" />
          </div>
          <p className="text-2xl font-bold text-text-primary mb-1">
            ${user.properties.reduce((sum, p) => sum + p.currentRent, 0).toLocaleString()}
          </p>
          <p className="text-xs text-accent">+8.2% from last month</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text-secondary">Avg Occupancy</h3>
            <Target className="w-5 h-5 text-primary" />
          </div>
          <p className="text-2xl font-bold text-text-primary mb-1">95.3%</p>
          <p className="text-xs text-accent">+2.1% from last month</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text-secondary">Avg Days Vacant</h3>
            <Calendar className="w-5 h-5 text-text-secondary" />
          </div>
          <p className="text-2xl font-bold text-text-primary mb-1">7.7</p>
          <p className="text-xs text-accent">-1.3 from last month</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text-secondary">ROI</h3>
            <TrendingUp className="w-5 h-5 text-accent" />
          </div>
          <p className="text-2xl font-bold text-text-primary mb-1">12.4%</p>
          <p className="text-xs text-accent">+0.8% from last month</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Trend */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Revenue & Occupancy Trends</h3>
          <Chart data={revenueData} type="line" />
        </Card>

        {/* Market Trends */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Market Trends</h3>
          <div className="space-y-4">
            {marketTrends.map((trend, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-text-secondary">{trend.metric}</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{trend.value}</span>
                  <TrendingUp className={`w-4 h-4 ${
                    trend.trend === 'up' ? 'text-accent' : 
                    trend.trend === 'down' ? 'text-red-500' : 'text-text-secondary'
                  }`} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Property Performance Table */}
      <Card className="p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Property Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 text-text-secondary font-medium">Property</th>
                <th className="text-left py-3 text-text-secondary font-medium">Monthly Revenue</th>
                <th className="text-left py-3 text-text-secondary font-medium">Occupancy Rate</th>
                <th className="text-left py-3 text-text-secondary font-medium">Avg Days Vacant</th>
                <th className="text-left py-3 text-text-secondary font-medium">Performance</th>
              </tr>
            </thead>
            <tbody>
              {user.properties.map((property, index) => (
                <tr key={property.propertyId} className="border-b border-gray-100">
                  <td className="py-4">
                    <div>
                      <p className="font-medium text-text-primary">{property.address}</p>
                      <p className="text-sm text-text-secondary capitalize">{property.propertyType}</p>
                    </div>
                  </td>
                  <td className="py-4 font-medium">${property.currentRent.toLocaleString()}</td>
                  <td className="py-4">
                    <span className="text-accent font-medium">
                      {(95 + Math.random() * 5).toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-4">{Math.floor(Math.random() * 15) + 3} days</td>
                  <td className="py-4">
                    <span className="px-2 py-1 bg-accent bg-opacity-10 text-accent text-xs rounded-full">
                      Excellent
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Insights and Recommendations */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Performance Insights</h3>
          <div className="space-y-4">
            <div className="p-4 bg-accent bg-opacity-10 rounded-lg">
              <h4 className="font-medium text-accent mb-2">Strong Performance</h4>
              <p className="text-sm text-text-secondary">
                Your portfolio is outperforming the market average by 12%. Consider expanding your investment.
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-primary mb-2">Optimization Opportunity</h4>
              <p className="text-sm text-text-secondary">
                Implementing AI pricing recommendations could increase revenue by $400/month.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Forecasting</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-text-secondary">Projected 6-month revenue</span>
                <span className="font-medium text-accent">$28,200</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-accent h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-text-secondary">Market growth potential</span>
                <span className="font-medium text-primary">+6.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '62%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}