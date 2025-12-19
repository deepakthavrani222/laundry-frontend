'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Shirt, 
  Package, 
  Calendar, 
  MapPin, 
  CreditCard,
  Plus,
  Minus,
  Clock,
  Truck
} from 'lucide-react'

const serviceTypes = [
  { id: 'washing', name: 'Wash & Fold', icon: Shirt, price: 30, description: 'Regular washing and folding' },
  { id: 'dry_cleaning', name: 'Dry Cleaning', icon: Package, price: 80, description: 'Professional dry cleaning' },
  { id: 'ironing', name: 'Iron & Press', icon: Shirt, price: 20, description: 'Professional ironing service' },
]

const itemTypes = [
  { id: 'mens_shirt', name: "Men's Shirt", basePrice: 30 },
  { id: 'womens_shirt', name: "Women's Shirt", basePrice: 35 },
  { id: 'trousers', name: 'Trousers', basePrice: 40 },
  { id: 'dress', name: 'Dress', basePrice: 60 },
  { id: 'suit', name: 'Suit', basePrice: 120 },
  { id: 'bedsheet', name: 'Bed Sheet', basePrice: 50 },
]

const timeSlots = [
  '09:00-11:00',
  '11:00-13:00',
  '13:00-15:00',
  '15:00-17:00',
  '17:00-19:00',
]

export default function NewOrderPage() {
  const [selectedService, setSelectedService] = useState('washing')
  const [items, setItems] = useState<{ [key: string]: number }>({})
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('')
  const [isExpress, setIsExpress] = useState(false)
  const [specialInstructions, setSpecialInstructions] = useState('')

  const updateItemQuantity = (itemId: string, change: number) => {
    setItems(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }))
  }

  const calculateTotal = () => {
    const service = serviceTypes.find(s => s.id === selectedService)
    const serviceMultiplier = service ? service.price / 30 : 1 // Base multiplier
    
    let total = 0
    Object.entries(items).forEach(([itemId, quantity]) => {
      const item = itemTypes.find(i => i.id === itemId)
      if (item && quantity > 0) {
        total += item.basePrice * serviceMultiplier * quantity
      }
    })
    
    if (isExpress) {
      total *= 1.5 // Express multiplier
    }
    
    return total
  }

  const getTotalItems = () => {
    return Object.values(items).reduce((sum, quantity) => sum + quantity, 0)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle order submission
    console.log({
      service: selectedService,
      items,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      isExpress,
      specialInstructions,
      total: calculateTotal()
    })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 mt-16">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Create New Order</h1>
        <p className="text-gray-600 mb-8">Schedule your laundry pickup in just a few steps</p>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Service Selection */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Select Service</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {serviceTypes.map((service) => (
                <div
                  key={service.id}
                  className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedService === service.id
                      ? 'border-teal-500 bg-teal-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedService(service.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <service.icon className={`w-8 h-8 ${selectedService === service.id ? 'text-teal-600' : 'text-gray-400'}`} />
                    <span className="text-lg font-bold text-gray-800">₹{service.price}</span>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">{service.name}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Item Selection */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Select Items</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {itemTypes.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-600">₹{item.basePrice} base price</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => updateItemQuantity(item.id, -1)}
                      className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-medium">{items[item.id] || 0}</span>
                    <button
                      type="button"
                      onClick={() => updateItemQuantity(item.id, 1)}
                      className="w-8 h-8 rounded-full bg-teal-500 hover:bg-teal-600 text-white flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Schedule Pickup */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Pickup Date</h2>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Time Slot</h2>
              <select
                value={selectedTimeSlot}
                onChange={(e) => setSelectedTimeSlot(e.target.value)}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              >
                <option value="">Select time slot</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Express Service */}
          <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200">
            <div className="flex items-center space-x-3">
              <Clock className="w-6 h-6 text-orange-600" />
              <div>
                <h3 className="font-medium text-gray-800">Express Service</h3>
                <p className="text-sm text-gray-600">Get your order back in 24 hours (+50% charge)</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isExpress}
                onChange={(e) => setIsExpress(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-teal-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
            </label>
          </div>

          {/* Special Instructions */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Special Instructions</h2>
            <textarea
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Any special care instructions for your items..."
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              rows={3}
            />
          </div>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Total Items:</span>
                <span className="font-medium">{getTotalItems()}</span>
              </div>
              <div className="flex justify-between">
                <span>Service:</span>
                <span className="font-medium">{serviceTypes.find(s => s.id === selectedService)?.name}</span>
              </div>
              {isExpress && (
                <div className="flex justify-between text-orange-600">
                  <span>Express Service:</span>
                  <span className="font-medium">+50%</span>
                </div>
              )}
              <hr className="my-2" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount:</span>
                <span>₹{calculateTotal()}</span>
              </div>
            </div>

            <Button
              type="submit"
              disabled={getTotalItems() === 0 || !selectedDate || !selectedTimeSlot}
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white py-3 text-lg font-medium"
            >
              <Truck className="w-5 h-5 mr-2" />
              Schedule Pickup - ₹{calculateTotal()}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}