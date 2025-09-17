import React, { useState } from 'react'
import { Plus, MapPin, DollarSign, Edit, TrendingUp, TrendingDown } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useData } from '../../contexts/DataContext'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Select from '../ui/Select'

export default function PropertiesPage() {
  const { user, updateUser } = useAuth()
  const { pricingRecommendations, generatePricingRecommendation } = useData()
  const [showAddForm, setShowAddForm] = useState(false)
  const [newProperty, setNewProperty] = useState({
    address: '',
    currentRent: '',
    listedFeatures: '',
    propertyType: 'apartment'
  })

  const handleAddProperty = () => {
    if (newProperty.address && newProperty.currentRent) {
      const property = {
        propertyId: `prop-${Date.now()}`,
        ...newProperty,
        currentRent: parseFloat(newProperty.currentRent),
        listedFeatures: newProperty.listedFeatures.split(',').map(f => f.trim()).filter(f => f),
        optimalRent: 0
      }
      
      const updatedProperties = [...(user.properties || []), property]
      updateUser({ properties: updatedProperties })
      
      // Generate pricing recommendation
      generatePricingRecommendation(property)
      
      setNewProperty({
        address: '',
        currentRent: '',
        listedFeatures: '',
        propertyType: 'apartment'
      })
      setShowAddForm(false)
    }
  }

  const updatePropertyRent = (propertyId, newRent) => {
    const updatedProperties = user.properties.map(p => 
      p.propertyId === propertyId ? { ...p, currentRent: parseFloat(newRent) } : p
    )
    updateUser({ properties: updatedProperties })
    
    // Regenerate recommendation
    const property = updatedProperties.find(p => p.propertyId === propertyId)
    if (property) {
      generatePricingRecommendation(property)
    }
  }

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Properties</h1>
          <p className="text-text-secondary">
            Manage your rental properties and pricing strategies
          </p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => setShowAddForm(true)}
          className="hidden sm:flex"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Property
        </Button>
      </div>

      {/* Add Property Form */}
      {showAddForm && (
        <Card className="p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Add New Property</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <Input
              placeholder="Property address"
              value={newProperty.address}
              onChange={(e) => setNewProperty({...newProperty, address: e.target.value})}
              icon={<MapPin className="w-4 h-4" />}
            />
            <Input
              type="number"
              placeholder="Current monthly rent"
              value={newProperty.currentRent}
              onChange={(e) => setNewProperty({...newProperty, currentRent: e.target.value})}
              icon={<DollarSign className="w-4 h-4" />}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <Select
              value={newProperty.propertyType}
              onChange={(value) => setNewProperty({...newProperty, propertyType: value})}
            >
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="condo">Condo</option>
              <option value="townhouse">Townhouse</option>
            </Select>
            <Input
              placeholder="Features (e.g., 2BR, 1BA, Parking)"
              value={newProperty.listedFeatures}
              onChange={(e) => setNewProperty({...newProperty, listedFeatures: e.target.value})}
            />
          </div>
          <div className="flex gap-3">
            <Button onClick={handleAddProperty} variant="primary">
              Add Property
            </Button>
            <Button onClick={() => setShowAddForm(false)} variant="outline">
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* Properties Grid */}
      {user?.properties?.length > 0 ? (
        <div className="grid gap-6">
          {user.properties.map((property) => {
            const recommendation = pricingRecommendations[property.propertyId]
            
            return (
              <Card key={property.propertyId} className="p-6">
                <div className="grid lg:grid-cols-4 gap-6">
                  {/* Property Info */}
                  <div className="lg:col-span-2">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-text-primary">
                          {property.address}
                        </h3>
                        <p className="text-text-secondary capitalize">
                          {property.propertyType}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {property.listedFeatures.map((feature, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Current Pricing */}
                  <div>
                    <p className="text-text-secondary text-sm mb-1">Current Rent</p>
                    <p className="text-2xl font-bold text-text-primary">
                      ${property.currentRent}
                      <span className="text-sm font-normal text-text-secondary">/month</span>
                    </p>
                  </div>

                  {/* AI Recommendation */}
                  <div>
                    {recommendation ? (
                      <>
                        <p className="text-text-secondary text-sm mb-1">AI Recommendation</p>
                        <div className="flex items-center gap-2 mb-2">
                          <p className="text-2xl font-bold text-accent">
                            ${recommendation.optimalRent}
                          </p>
                          {recommendation.adjustment !== 0 && (
                            <span className={`flex items-center gap-1 text-sm ${
                              recommendation.adjustment > 0 ? 'text-accent' : 'text-red-500'
                            }`}>
                              {recommendation.adjustment > 0 ? 
                                <TrendingUp className="w-4 h-4" /> : 
                                <TrendingDown className="w-4 h-4" />
                              }
                              {recommendation.adjustmentPercentage}%
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-text-secondary mb-3">
                          {recommendation.reasoning}
                        </p>
                        
                        {Math.abs(recommendation.adjustment) > 25 && (
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="primary"
                              onClick={() => updatePropertyRent(property.propertyId, recommendation.optimalRent)}
                            >
                              Apply Recommendation
                            </Button>
                            <Button size="sm" variant="outline">
                              View Details
                            </Button>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="flex items-center justify-center h-16">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">No Properties Yet</h3>
          <p className="text-text-secondary mb-4">
            Add your first property to start getting AI-powered insights and recommendations.
          </p>
          <Button variant="primary" onClick={() => setShowAddForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Property
          </Button>
        </Card>
      )}

      {/* Mobile Add Button */}
      <div className="sm:hidden fixed bottom-6 right-6">
        <Button 
          variant="primary" 
          onClick={() => setShowAddForm(true)}
          className="rounded-full w-14 h-14 shadow-lg"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}