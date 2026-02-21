import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Music, 
  Sparkles, 
  Star, 
  Zap, 
  Heart, 
  Award, 
  Users, 
  Calendar,
  ArrowRight 
} from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      icon: Music,
      title: 'Concert Tickets',
      description: 'Access to premium music events, festivals, and exclusive concerts.',
      features: ['VIP Seating Options', 'Early Access Tickets', 'Meet & Greet Packages'],
      price: 'From $29.99'
    },
    {
      icon: Sparkles,
      title: 'VIP Party Access',
      description: 'Exclusive VIP experiences with premium seating and special amenities.',
      features: ['Priority Entry', 'Premium Seating', 'Complimentary Drinks'],
      price: 'From $99.99'
    },
    {
      icon: Star,
      title: 'Festival Passes',
      description: 'Multi-day passes for major music and cultural festivals.',
      features: ['All-Day Access', 'Food & Drink Credits', 'Exclusive Areas'],
      price: 'From $149.99'
    },
    {
      icon: Zap,
      title: 'Nightclub Reservations',
      description: 'VIP table reservations and bottle service at premier nightlife venues.',
      features: ['Table Service', 'Bottle Priority', 'Dedicated Waitstaff'],
      price: 'From $199.99'
    },
    {
      icon: Heart,
      title: 'Private Party Planning',
      description: 'Custom event planning for birthday parties, celebrations, and special occasions.',
      features: ['Custom Themes', 'Entertainment Booking', 'Catering Coordination'],
      price: 'Custom Quote'
    },
    {
      icon: Award,
      title: 'Corporate Events',
      description: 'Professional event planning for company parties and networking events.',
      features: ['Venue Selection', 'Catering Options', 'Audio/Visual Setup'],
      price: 'Custom Quote'
    }
  ];

  const eventCategories = [
    { name: 'Electronic Music', events: 42, icon: Music },
    { name: 'Live Concerts', events: 38, icon: Sparkles },
    { name: 'Nightclubs', events: 27, icon: Zap },
    { name: 'Festivals', events: 19, icon: Star },
    { name: 'Private Parties', events: 15, icon: Heart },
    { name: 'Corporate Events', events: 12, icon: Award }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Choose Event',
      description: 'Browse our extensive collection of parties and events'
    },
    {
      step: '02',
      title: 'Select Tickets',
      description: 'Pick your preferred tickets and service packages'
    },
    {
      step: '03',
      title: 'Secure Booking',
      description: 'Complete your booking with secure payment processing'
    },
    {
      step: '04',
      title: 'Enjoy Event',
      description: 'Experience your event and create unforgettable memories'
    }
  ];

  return (
    <div className="bg-white">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1514525253161-7a46d19cd81c?auto=format&fit=crop&q=80"
            alt="Music Festival"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center lg:text-left pt-20 lg:pt-0"
            >
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-amber-500/20 text-amber-400 text-sm font-semibold rounded-full border border-amber-400/30 backdrop-blur-sm">
                  PREMIUM PARTY EXPERIENCES
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-6 leading-tight">
                Premium <span className="text-amber-400">Event Services</span><br />
                for Unforgettable Nights
              </h1>
              <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl font-dm">
                Access the best parties, concerts, and nightlife experiences with our premium event services. 
                From VIP access to exclusive packages, we make every night memorable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/events" className="bg-amber-500 hover:bg-amber-600 text-white font-dm font-semibold px-8 py-4 rounded-lg transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  Browse Events
                </Link>
                <Link to="/contact" className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-dm font-semibold px-8 py-4 rounded-lg transition-all duration-300 text-center">
                  Contact Us
                </Link>
              </div>
            </motion.div>

            {/* Right Side - Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80"
                    alt="VIP Event Access"
                    className="w-full h-auto rounded-2xl shadow-2xl"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20">
                  <Music className="w-14 h-14 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-gray-900 mb-6">
              Our Premium Services
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
              Comprehensive event access and experiences tailored to make your night unforgettable
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EVENT CATEGORIES ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-gray-900 mb-6">
              Event Categories
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
              Discover the hottest event categories for your next night out
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {eventCategories.map((category, i) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-amber-200 group"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <category.icon className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-playfair font-bold text-gray-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm font-dm">
                  {category.events} upcoming events
                </p>
                <div className="mt-6">
                  <Link 
                    to={`/events?category=${category.name.toLowerCase().replace(' ', '-')}`}
                    className="inline-flex items-center text-amber-600 hover:text-amber-700 font-dm font-semibold text-sm group"
                  >
                    Browse Events
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BOOKING PROCESS ===== */}
      <section className="py-24 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-gray-900 mb-6">
              Easy Booking Process
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
              Getting your tickets and access is simple and secure
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl font-playfair font-bold text-amber-600">{step.step}</span>
                </div>
                <h3 className="text-xl font-playfair font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-dm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-24 bg-gradient-to-r from-gray-900 to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&q=80"
            alt="Party Background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 to-transparent"></div>
        
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-white mb-6">
              Ready to Experience the Best Nights?
            </h2>
            <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto font-dm">
              Join thousands of party enthusiasts who trust us for their best nights out.
            </p>
            <Link to="/events" className="inline-flex items-center bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-dm font-semibold px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Browse Events Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;