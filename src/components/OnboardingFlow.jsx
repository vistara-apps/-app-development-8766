import React, { useState } from 'react'
import { Check, Plus, MapPin, DollarSign } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from './ui/Button'
import Input from './ui/Input'
import Card from './ui/Card'
import Select from './ui/Select'

const steps = [
  { id: 1, title: 'Choose Plan', description: 'Select your subscription tier' },
  { id: 2, title: 'Add Properties', description: 'Add your rental properties' },
  { id: 3, title: 'Complete Setup', description: 'Finalize your account' }
]

const subscriptionTiers = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$29',
    period: '/month',
    properties: '1-5 properties',
    features: ['Basic pricing recommendations', 'Competitor analysis', 'Email support']
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '$79',
    period: '/month',
    properties: '6-15 properties',
    features: ['Advanced AI pricing', 'Portfolio analytics', 'Priority support', 'Custom reports']
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '$149',
    period: '/month',
    properties: '16+ properties',
    features: ['Full feature access', 'API integration', 'Dedicated support', 'White-label options']
  }
]

export default function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedTier, setSelectedTier] = useState('starter')
  const [properties, setProperties] = useState([])
  const [newProperty, setNewProperty] = useState({
    address: '',
    currentRent: '',
    listedFeatures: '',
    propertyType: 'apartment'
  })
  const { completeOnboarding } = useAuth()

  const handleAddProperty = () => {
    if (newProperty.address && newProperty.currentRent) {
      const property = {
        propertyId: `prop-${Date.now()}`,
        ...newProperty,
        currentRent: parseFloat(newProperty.currentRent),
        listedFeatures: newProperty.listedFeatures.split(',').map(f => f.trim()).filter(f => f),
        optimalRent: 0
      }
      setProperties([...properties, property])
      setNewProperty({
        address: '',
        currentRent: '',
        listedFeatures: '',
        propertyType: 'apartment'
      })
    }
  }

  const handleComplete = () => {
    completeOnboarding(selectedTier, properties)
  }

  const canProceed = () => {
    if (currentStep === 1) return selectedTier
    if (currentStep === 2) return properties.length > 0
    return true
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto py-8">
        {/* Progress steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium
                  ${currentStep > step.id ? 'bg-accent text-white' : 
                    currentStep === step.id ? 'bg-primary text-white' : 
                    'bg-gray-200 text-gray-600'}
                `}>
                  {currentStep > step.id ? <Check className="w-4 h-4" /> : step.id}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-px mx-4 ${
                    currentStep > step.id ? 'bg-accent' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="animate-fade-in">
          {currentStep === 1 && (
            <div className="text-center">
              <h2 className="text-3xl font-bold text-text-primary mb-4">Choose Your Plan</h2>
              <p className="text-text-secondary mb-8">Select the subscription tier that fits your portfolio</p>
              
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {subscriptionTiers.map((tier) => (
                  <Card
                    key={tier.id}
                    className={`p-6 cursor-pointer transition-all ${
                      selectedTier === tier.id ? 'ring-2 ring-primary bg-blue-50' : 'hover:shadow-lg'
                    }`}
                    onClick={() => setSelectedTier(tier.id)}
                  >
                    <div className="text-center">
                      <h3 className="text-xl font-semibold mb-2">{tier.name}</h3>
                      <div className="mb-4">
                        <span className="text-3xl font-bold text-primary">{tier.price}</span>
                        <span className="text-text-secondary">{tier.period}</span>
                      </div>
                      <p className="text-accent font-medium mb-4">{tier.properties}</p>
                      <ul className="space-y-2 text-sm text-text-secondary">
                        {tier.features.map((feature, index) => (
                          <li key={index} className="flex items-center justify-center gap-2">
                            <Check className="w-4 h-4 text-accent" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-3xl font-bold text-text-primary text-center mb-4">Add Your Properties</h2>
              <p className="text-text-secondary text-center mb-8">Start by adding your first rental property</p>
              
              <div className="max-w-2xl mx-auto">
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
                  <Button onClick={handleAddProperty} variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Property
                  </Button>
                </Card>

                {properties.length > 0 && (
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Your Properties</h3>
                    <div className="space-y-3">
                      {properties.map((property) => (
                        <div key={property.propertyId} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium">{property.address}</p>
                            <p className="text-sm text-text-secondary">
                              ${property.currentRent}/month • {property.propertyType}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-accent font-medium">
                              {property.listedFeatures.join(', ')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-text-primary mb-4">You're All Set!</h2>
              <p className="text-text-secondary mb-8">
                Your SmartRental Pro account is ready. We'll start analyzing your properties and generating pricing recommendations.
              </p>
              
              <Card className="p-6 mb-8">
                <h3 className="text-lg font-semibold mb-4">Setup Summary</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Plan:</span>
                    <span className="font-medium capitalize">{selectedTier}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Properties:</span>
                    <span className="font-medium">{properties.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Monthly Cost:</span>
                    <span className="font-medium">
                      {subscriptionTiers.find(t => t.id === selectedTier)?.price}/month
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          
          {currentStep < 3 ? (
            <Button
              variant="primary"
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={!canProceed()}
            >
              Next
            </Button>
          ) : (
            <Button variant="primary" onClick={handleComplete}>
              Complete Setup
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}