import React, { useEffect } from 'react'
import { TrendingUp, TrendingDown, Target, AlertCircle, CheckCircle } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useData } from '../../contexts/DataContext'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Chart from '../ui/Chart'

export default function PricingPage() {
  const { user } = useAuth()
  const { pricingRecommendations, generatePricingRecommendation, marketData } = useData()

  useEffect(() => {
    if (user?.properties) {
      user.properties.forEach(property => {
        generatePricingRecommendation(property)
      })
    }
  }, [user?.properties])

  const totalCurrentRent = user?.properties?.reduce((sum, p) => sum + p.currentRent, 0) || 0
  const totalOptimalRent = user?.properties?.reduce((sum, p) => {
    const rec = pricingRecommendations[p.propertyId]
    return sum + (rec?.optimalRent || p.currentRent)
  }, 0) || 0
  const totalPotential = totalOptimalRent - totalCurrentRent

  const chartData = user?.properties?.map(property => {
    const rec = pricingRecommendations[property.propertyId]
    return {
      name: property.address.split(' ').slice(-2).join(' '), // Last 2 words of address
      current: property.currentRent,
      optimal: rec?.optimalRent || property.currentRent,
      difference: (rec?.optimalRent || property.currentRent) - property.currentRent
    }
  }) || []

  if (!user?.properties?.length) {
    return (
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-text-primary mb-8">AI Pricing Engine</h1>
        
        <Card className="p-8 text-center">
          <Target className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Properties to Analyze</h2>
          <p className="text-text-secondary">
            Add properties to get AI-powered pricing recommendations.
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">AI Pricing Engine</h1>
        <p className="text-text-secondary">
          Optimize your rental prices with AI-powered market analysis
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Current Revenue</h3>
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>
          <p className="text-3xl font-bold text-text-primary mb-2">
            ${totalCurrentRent.toLocaleString()}
          </p>
          <p className="text-text-secondary text-sm">Monthly total</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Optimal Revenue</h3>
            <Target className="w-6 h-6 text-accent" />
          </div>
          <p className="text-3xl font-bold text-accent mb-2">
            ${totalOptimalRent.toLocaleString()}
          </p>
          <p className="text-text-secondary text-sm">AI recommended</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Revenue Opportunity</h3>
            {totalPotential >= 0 ? (
              <TrendingUp className="w-6 h-6 text-accent" />
            ) : (
              <TrendingDown className="w-6 h-6 text-red-500" />
            )}
          </div>
          <p className={`text-3xl font-bold mb-2 ${
            totalPotential >= 0 ? 'text-accent' : 'text-red-500'
          }`}>
            {totalPotential >= 0 ? '+' : ''}${totalPotential.toLocaleString()}
          </p>
          <p className="text-text-secondary text-sm">
            {((totalPotential / totalCurrentRent) * 100).toFixed(1)}% change
          </p>
        </Card>
      </div>

      {/* Pricing Chart */}
      <Card className="p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Current vs Optimal Pricing</h3>
        <Chart data={chartData} type="bar" />
      </Card>

      {/* Property Recommendations */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-text-primary">Property Recommendations</h3>
        
        {user.properties.map((property) => {
          const recommendation = pricingRecommendations[property.propertyId]
          
          if (!recommendation) {
            return (
              <Card key={property.propertyId} className="p-6">
                <div className="flex items-center justify-center h-20">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                </div>
              </Card>
            )
          }

          const isIncrease = recommendation.adjustment > 0
          const isSignificant = Math.abs(recommendation.adjustment) > 25

          return (
            <Card key={property.propertyId} className="p-6">
              <div className="grid lg:grid-cols-4 gap-6">
                <div className="lg:col-span-2">
                  <h4 className="text-lg font-semibold text-text-primary mb-2">
                    {property.address}
                  </h4>
                  <p className="text-text-secondary mb-4">
                    {recommendation.reasoning}
                  </p>
                  <div className="flex items-center gap-2">
                    {isSignificant ? (
                      <AlertCircle className="w-4 h-4 text-amber-500" />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-accent" />
                    )}
                    <span className="text-sm text-text-secondary">
                      {recommendation.confidence.toFixed(0)}% confidence
                    </span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-text-secondary text-sm mb-1">Current Rent</p>
                  <p className="text-2xl font-bold text-text-primary">
                    ${property.currentRent}
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-text-secondary text-sm mb-1">Recommended</p>
                  <p className="text-2xl font-bold text-accent mb-2">
                    ${recommendation.optimalRent}
                  </p>
                  <div className={`flex items-center justify-center gap-1 text-sm ${
                    isIncrease ? 'text-accent' : 'text-red-500'
                  }`}>
                    {isIncrease ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {isIncrease ? '+' : ''}${recommendation.adjustment} ({recommendation.adjustmentPercentage}%)
                  </div>
                </div>
              </div>

              {isSignificant && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary" size="sm">
                      Apply Recommendation
                    </Button>
                    <Button variant="outline" size="sm">
                      Schedule Gradual Increase
                    </Button>
                    <Button variant="outline" size="sm">
                      View Market Analysis
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {/* Market Insights */}
      <Card className="p-6 mt-8">
        <h3 className="text-lg font-semibold mb-4">Market Insights</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium mb-2">Pricing Strategy Tips</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>• Consider gradual increases of 3-5% to minimize tenant turnover</li>
              <li>• Monitor seasonal demand patterns for optimal timing</li>
              <li>• Factor in property improvements when implementing increases</li>
              <li>• Review competitor moves weekly for market positioning</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Market Conditions</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Market Demand</span>
                <span className="text-sm font-medium text-accent">High (87%)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Average Rent Growth</span>
                <span className="text-sm font-medium text-accent">+4.2% YoY</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Vacancy Rate</span>
                <span className="text-sm font-medium text-primary">3.1%</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}