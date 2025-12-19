import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  MapPin, 
  Shirt, 
  Sparkles, 
  Truck, 
  CheckCircle, 
  Clock, 
  CreditCard, 
  Headphones,
  Star,
  ArrowRight,
  Shield,
  Zap,
  Award,
  Users,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-800">LaundryPro</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#" className="text-gray-600 hover:text-teal-500">Home</Link>
              <Link href="#" className="text-gray-600 hover:text-teal-500">Services</Link>
              <Link href="#" className="text-gray-600 hover:text-teal-500">Pricing</Link>
              <Link href="#" className="text-gray-600 hover:text-teal-500">Help</Link>
              <Link href="/auth/login">
                <Button className="bg-teal-500 hover:bg-teal-600 text-white">
                  Schedule Free Pickup
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-20 h-20 bg-teal-500 rounded-full"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-blue-500 rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-cyan-500 rounded-full"></div>
          <div className="absolute bottom-40 right-1/3 w-8 h-8 bg-teal-400 rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center bg-teal-100 text-teal-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Star className="w-4 h-4 mr-2" />
                India's #1 Laundry Service
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-800 mb-6 leading-tight">
                Welcome to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-600">
                  LaundryPro
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-2">
                Serving across <span className="font-bold text-teal-600 text-2xl">20+ Cities</span> with over
              </p>
              <p className="text-xl text-gray-600 mb-8">
                <span className="font-bold text-teal-600 text-2xl">20+ Outlets</span> across the nation.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center space-x-3 bg-white/70 backdrop-blur-sm rounded-lg p-3">
                  <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">24-48 Hour Delivery</span>
                </div>
                <div className="flex items-center space-x-3 bg-white/70 backdrop-blur-sm rounded-lg p-3">
                  <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">100% Safe & Secure</span>
                </div>
                <div className="flex items-center space-x-3 bg-white/70 backdrop-blur-sm rounded-lg p-3">
                  <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Easy Payment</span>
                </div>
                <div className="flex items-center space-x-3 bg-white/70 backdrop-blur-sm rounded-lg p-3">
                  <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                    <Headphones className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">24/7 Support</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth/register">
                  <Button size="lg" className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 w-full sm:w-auto">
                    <Truck className="w-5 h-5 mr-2" />
                    Schedule Free Pickup
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button size="lg" variant="outline" className="border-2 border-teal-500 text-teal-600 hover:bg-teal-50 hover:border-teal-600 w-full sm:w-auto">
                    <ArrowRight className="w-5 h-5 mr-2" />
                    Login to Dashboard
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative animate-fade-in-right">
              {/* Floating Discount Badge */}
              <div className="absolute -top-4 -right-4 z-20 animate-bounce">
                <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-full p-4 shadow-2xl">
                  <div className="text-center">
                    <div className="text-2xl font-bold">UP TO</div>
                    <div className="text-3xl font-bold">20%</div>
                    <div className="text-sm">OFF</div>
                  </div>
                </div>
              </div>
              
              {/* Main Hero Image Container */}
              <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-2xl border border-gray-100">
                <div className="text-center">
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                    <Shirt className="w-32 h-32 text-teal-500 mx-auto mb-6 relative z-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-2">Premium Care</h3>
                  <p className="text-gray-600 mb-4">For Your Precious Clothes</p>
                  <div className="flex justify-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  </div>
                  <p className="text-sm text-gray-500 mt-2">Trusted by 50,000+ customers</p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-1/4 -left-6 bg-white rounded-full p-3 shadow-lg animate-float">
                <Sparkles className="w-6 h-6 text-teal-500" />
              </div>
              <div className="absolute bottom-1/4 -right-6 bg-white rounded-full p-3 shadow-lg animate-float-delayed">
                <Award className="w-6 h-6 text-teal-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-teal-500 font-semibold mb-2">Right to Your Doorstep</p>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              We Collect, Clean, and Deliver Your<br />
              Laundry & Dry Cleaning
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              At LaundryPro, we offer a seamless laundry and dry cleaning experience tailored 
              to your busy lifestyle. From pickup to delivery, every step is handled with 
              professionalism and care.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <CreditCard className="w-12 h-12 text-teal-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Order Online</h3>
                <p className="text-gray-600">Place your laundry request in just a few clicks.</p>
              </div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <Truck className="w-12 h-12 text-teal-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Pick Up</h3>
                <p className="text-gray-600">We collect your clothes right from your doorstep.</p>
              </div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <Sparkles className="w-12 h-12 text-teal-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Cleaning</h3>
                <p className="text-gray-600">Expert care with advanced cleaning technology.</p>
              </div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <CheckCircle className="w-12 h-12 text-teal-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Drop Off</h3>
                <p className="text-gray-600">Fresh, clean clothes delivered back to you on time.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-teal-500" />
                  <span className="text-gray-700">Quick Pickup & Delivery</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-teal-500" />
                  <span className="text-gray-700">Affordable Pricing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-teal-500" />
                  <span className="text-gray-700">Eco-Friendly Cleaning Solutions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-teal-500" />
                  <span className="text-gray-700">Real-Time Order Tracking</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-teal-500" />
                  <span className="text-gray-700">Dedicated Customer Support</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to get started?</h3>
              <p className="text-gray-600 mb-6">Join thousands of satisfied customers who trust us with their laundry needs.</p>
              <div className="flex gap-4">
                <Button className="bg-gray-700 hover:bg-gray-800 text-white">
                  <Truck className="w-5 h-5 mr-2" />
                  Schedule Free Pickup
                </Button>
                <Button variant="outline" className="border-teal-500 text-teal-500 hover:bg-teal-50">
                  Chat on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-teal-500 font-semibold mb-2">Premium Laundry And Dry Clean Service in India</p>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Quality Cleaning with Great Savings!</h2>
            <p className="text-gray-600 max-w-4xl mx-auto">
              At LaundryPro, we take care of all your clothing needs — from everyday home wear to formal office attire — ensuring 
              each piece is cleaned with expert care. Our services go beyond garments, offering shoe cleaning, curtain cleaning, 
              carpet cleaning, and more to provide complete home care solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl text-center transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="relative mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">20+</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Areas we Cover</h3>
              <p className="text-gray-600 mb-4">Locate your nearest LaundryPro store effortlessly.</p>
              <Button className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white w-full group-hover:shadow-lg transition-all duration-300">
                Check Store
              </Button>
            </div>

            <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl text-center transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="relative mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Shirt className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Shoe Cleaning</h3>
              <p className="text-gray-600 mb-4">Clean, fresh, and polished shoes every time.</p>
              <Button className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white w-full group-hover:shadow-lg transition-all duration-300">
                Schedule Now
              </Button>
            </div>

            <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl text-center transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="relative mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Star className="w-3 h-3 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Laundry</h3>
              <p className="text-gray-600 mb-4">Expert laundry service for perfectly washed and pressed garments.</p>
              <Button className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white w-full group-hover:shadow-lg transition-all duration-300">
                Schedule Now
              </Button>
            </div>

            <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl text-center transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="relative mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-400 rounded-full flex items-center justify-center">
                  <Zap className="w-3 h-3 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Dry Cleaning</h3>
              <p className="text-gray-600 mb-4">Expert dry cleaning to keep your clothes fresh and flawless.</p>
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white w-full group-hover:shadow-lg transition-all duration-300">
                Schedule Now
              </Button>
            </div>
          </div>

          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gray-700 hover:bg-gray-800 text-white">
                <Truck className="w-5 h-5 mr-2" />
                Schedule Free Pickup
              </Button>
              <Button variant="outline" className="border-teal-500 text-teal-500 hover:bg-teal-50">
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-teal-500 to-cyan-600">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">50K+</div>
              <div className="text-teal-100">Happy Customers</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">20+</div>
              <div className="text-teal-100">Cities Covered</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">1M+</div>
              <div className="text-teal-100">Orders Completed</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">4.9</div>
              <div className="text-teal-100">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Ready to Experience Premium Care?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust LaundryPro for their laundry and dry cleaning needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                <Truck className="w-5 h-5 mr-2" />
                Get Started Now
              </Button>
            </Link>
            <Link href="tel:+919876543210">
              <Button size="lg" variant="outline" className="border-2 border-teal-500 text-teal-600 hover:bg-teal-50">
                <Phone className="w-5 h-5 mr-2" />
                Call Us Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">LaundryPro</span>
              </div>
              <p className="text-gray-400 mb-4">Premium laundry and dry cleaning services at your doorstep across India.</p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-500 transition-colors cursor-pointer">
                  <Facebook className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-500 transition-colors cursor-pointer">
                  <Instagram className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-500 transition-colors cursor-pointer">
                  <Twitter className="w-5 h-5" />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">Wash & Fold</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Dry Cleaning</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Shoe Cleaning</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Curtain Cleaning</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>support@laundrypro.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Available in 20+ Cities</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 LaundryPro. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  )
}