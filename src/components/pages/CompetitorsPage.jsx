import React, { useEffect } from 'react'
import { MapPin, DollarSign, Eye, TrendingUp, Users } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useData } from '../../contexts/DataContext'
import Card from '../ui/Card'
import Button from '../ui/Button'

export default function CompetitorsPage() {
  const { user } = useAuth()
  const { competitorListings, refreshCompetitorData } = useData()

  useEffect(() => {
    if (user?.properties) {
      user.properties.forEach(property => {
        if (!competitorListings[property.propertyId]) {
          refreshCompetitorData(property.propertyId)
        }
      })
    }
  }, [user?.properties, competitorListings, refreshCompetitorData])

  if (!user?.properties?.length) {
    return (
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-text-primary mb-8">Competitor Analysis</h1>
        
        <Card className="p-8 text-center">
          <Users className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Properties to Analyze</h2>
          <p className="text-text-secondary">
            Add properties to view competitor listings and market analysis.
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Competitor Analysis</h1>
        <p className="text-text-secondary">
          Stay ahead with real-time competitor insights and market positioning
        </p>
      </div>

      {/* Market Summary */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text-secondary">Active Competitors</h3>
            <Users className="w-5 h-5 text-primary" />
          </div>
          <p className="text-2xl font-bold text-text-primary">
            {Object.values(competitorListings).flat().length}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text-secondary">Avg Market Rent</h3>
            <DollarSign className="w-5 h-5 text-accent" />
          </div>
          <p className="text-2xl font-bold text-text-primary">
            ${Math.round(Object.values(competitorListings).flat().reduce((sum, comp) => sum + comp.competitorRent, 0) / Math.max(Object.values(competitorListings).flat().length, 1)).toLocaleString()}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text-secondary">Price Range</h3>
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <p className="text-lg font-bold text-text-primary">
            ${Math.min(...Object.values(competitorListings).flat().map(c => c.competitorRent)) || 0} - ${Math.max(...Object.values(competitorListings).flat().map(c => c.competitorRent)) || 0}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-text-secondary">Last Updated</h3>
            <Eye className="w-5 h-5 text-text-secondary" />
          </div>
          <p className="text-sm font-medium text-accent">
            {new Date().toLocaleDateString()}
          </p>
        </Card>
      </div>

      {/* Property-wise Competitor Analysis */}
      <div className="space-y-8">
        {user.properties.map((property) => {
          const competitors = competitorListings[property.propertyId] || []
          const avgCompetitorRent = competitors.length > 0 
            ? competitors.reduce((sum, comp) => sum + comp.competitorRent, 0) / competitors.length 
            : 0

          return (
            <div key={property.propertyId}>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-text-primary">
                    {property.address}
                  </h2>
                  <p className="text-text-secondary">
                    Your rent: ${property.currentRent} | Market avg: ${Math.round(avgCompetitorRent)}
                    {avgCompetitorRent > 0 && (
                      <span className={`ml-2 ${
                        property.currentRent > avgCompetitorRent ? 'text-red-500' : 'text-accent'
                      }`}>
                        ({property.currentRent > avgCompetitorRent ? 'Above' : 'Below'} market)
                      </span>
                    )}
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => refreshCompetitorData(property.propertyId)}
                >
                  Refresh Data
                </Button>
              </div>

              {competitors.length > 0 ? (
                <div className="grid gap-4">
                  {competitors.map((competitor) => (
                    <Card key={competitor.listingId} className="p-6">
                      <div className="grid md:grid-cols-4 gap-4 items-center">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <MapPin className="w-4 h-4 text-text-secondary" />
                            <span className="font-medium text-text-primary">
                              {competitor.competitorAddress}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {competitor.competitorFeatures.map((feature, index) => (
                              <span 
                                key={index}
                                className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="text-center">
                          <p className="text-sm text-text-secondary mb-1">Monthly Rent</p>
                          <p className="text-xl font-bold text-text-primary">
                            ${competitor.competitorRent.toLocaleString()}
                          </p>
                        </div>

                        <div className="text-center">
                          <p className="text-sm text-text-secondary mb-1">vs Your Price</p>
                          <p className={`text-lg font-semibold ${
                            competitor.competitorRent > property.currentRent 
                              ? 'text-red-500' 
                              : 'text-accent'
                          }`}>
                            {competitor.competitorRent > property.currentRent ? '+' : ''}
                            ${competitor.competitorRent - property.currentRent}
                          </p>
                        </div>

                        <div className="text-center">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="p-6">
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-text-secondary">Loading competitor data...</p>
                  </div>
                </Card>
              )}
            </div>
          )
        })}
      </div>

      {/* Market Insights */}
      <Card className="p-6 mt-8">
        <h3 className="text-lg font-semibold mb-4">Competitive Intelligence</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium mb-3">Market Positioning Tips</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>• Monitor new listings weekly to stay competitive</li>
              <li>• Highlight unique features that competitors lack</li>
              <li>• Consider strategic pricing 2-5% below premium competitors</li>
              <li>• Track competitor vacancy rates and listing duration</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-3">Recent Market Activity</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">New listings this week</span>
                <span className="text-sm font-medium text-primary">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Average days on market</span>
                <span className="text-sm font-medium text-accent">18 days</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Price increases</span>
                <span className="text-sm font-medium text-red-500">3 properties</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}