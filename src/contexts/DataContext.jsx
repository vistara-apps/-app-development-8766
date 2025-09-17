import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

// Mock data generators
const generateMarketData = () => ({
  demandIndex: Math.random() * 100,
  averageRent: 1800 + Math.random() * 800,
  occupancyRate: 85 + Math.random() * 15,
  competitorCount: Math.floor(Math.random() * 50) + 10
})

const generateCompetitorListings = (propertyId) => {
  const competitors = []
  for (let i = 0; i < 5; i++) {
    competitors.push({
      listingId: `comp-${propertyId}-${i}`,
      propertyId,
      competitorAddress: `${Math.floor(Math.random() * 9999)} Competitor St`,
      competitorRent: 1500 + Math.random() * 1000,
      competitorFeatures: ['2BR', '1BA', 'Parking', 'Balcony'].slice(0, Math.floor(Math.random() * 4) + 1),
      lastScraped: new Date().toISOString()
    })
  }
  return competitors
}

const calculateOptimalRent = (currentRent, marketData, competitors) => {
  const avgCompetitorRent = competitors.reduce((sum, comp) => sum + comp.competitorRent, 0) / competitors.length
  const marketMultiplier = marketData.demandIndex / 100
  const optimalRent = (avgCompetitorRent * 0.7 + currentRent * 0.3) * (0.9 + marketMultiplier * 0.2)
  return Math.round(optimalRent)
}

export function DataProvider({ children }) {
  const [marketData, setMarketData] = useState({})
  const [competitorListings, setCompetitorListings] = useState({})
  const [pricingRecommendations, setPricingRecommendations] = useState({})

  const refreshMarketData = (location) => {
    const data = generateMarketData()
    setMarketData(prev => ({ ...prev, [location]: data }))
    return data
  }

  const refreshCompetitorData = (propertyId) => {
    const competitors = generateCompetitorListings(propertyId)
    setCompetitorListings(prev => ({ ...prev, [propertyId]: competitors }))
    return competitors
  }

  const generatePricingRecommendation = (property) => {
    const location = property.address
    const market = marketData[location] || refreshMarketData(location)
    const competitors = competitorListings[property.propertyId] || refreshCompetitorData(property.propertyId)
    
    const optimalRent = calculateOptimalRent(property.currentRent, market, competitors)
    const recommendation = {
      propertyId: property.propertyId,
      currentRent: property.currentRent,
      optimalRent,
      adjustment: optimalRent - property.currentRent,
      adjustmentPercentage: ((optimalRent - property.currentRent) / property.currentRent * 100).toFixed(1),
      confidence: 85 + Math.random() * 15,
      reasoning: generateReasoningText(property.currentRent, optimalRent, market),
      lastUpdated: new Date().toISOString()
    }

    setPricingRecommendations(prev => ({ ...prev, [property.propertyId]: recommendation }))
    return recommendation
  }

  const generateReasoningText = (currentRent, optimalRent, market) => {
    const adjustment = optimalRent - currentRent
    if (adjustment > 50) {
      return `Market demand is high (${market.demandIndex.toFixed(0)}%) and you're priced below market. Consider a gradual increase.`
    } else if (adjustment < -50) {
      return `Your current pricing is above market average. Consider reducing to improve occupancy.`
    } else {
      return `Your pricing is well-aligned with market conditions. Monitor for seasonal changes.`
    }
  }

  const value = {
    marketData,
    competitorListings,
    pricingRecommendations,
    refreshMarketData,
    refreshCompetitorData,
    generatePricingRecommendation
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}