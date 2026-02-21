import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ArrowRight, Tent, Sofa, Heart, Award,
    CheckCircle, Zap, Tag, User, Quote,
    Play, Star, Clock, MapPin, Phone, Mail
} from 'lucide-react';
import { eventService } from '../api/eventService';
import EventCard from '../components/EventCard';
import { EventCardSkeleton } from '../components/Skeletons';
import toast from 'react-hot-toast';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const data = await eventService.getAllEvents();
            const visibleEvents = data.filter(e => e.status !== 'REJECTED');
            setEvents(visibleEvents);
        } catch (error) {
            toast.error('Failed to load events');
        } finally {
            setLoading(false);
        }
    };

    // Data arrays for PartyTent theme
    const services = [
        { 
            name: 'Concert Tickets', 
            icon: Heart, 
            desc: 'Access to premium music events, festivals, and exclusive concerts.' 
        },
        { 
            name: 'VIP Party Access', 
            icon: Award, 
            desc: 'Exclusive VIP experiences with premium seating and special amenities.' 
        },
        { 
            name: 'Festival Passes', 
            icon: User, 
            desc: 'Multi-day passes for major music and cultural festivals.' 
        },
        { 
            name: 'Nightclub Reservations', 
            icon: Tent, 
            desc: 'VIP table reservations and bottle service at premier nightlife venues.' 
        }
    ];

    const categories = [
        { name: 'Music Festivals', count: 25, image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd81c?auto=format&fit=crop&q=80' },
        { name: 'Night Clubs', count: 18, image: 'https://images.unsplash.com/photo-1564848721209-3a8a2d7dca18?auto=format&fit=crop&q=80' },
        { name: 'Concert Series', count: 12, image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80' }
    ];

    const products = [
        { name: 'VIP Festival Pass', category: 'Music Festivals', price: '$299.00', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd81c?auto=format&fit=crop&q=80' },
        { name: 'Premium Concert Seat', category: 'Concert Series', price: '$149.00', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80' },
        { name: 'Nightclub VIP Table', category: 'Night Clubs', price: '$499.00', image: 'https://images.unsplash.com/photo-1564848721209-3a8a2d7dca18?auto=format&fit=crop&q=80' },
        { name: 'Early Bird Ticket', category: 'Concert Series', price: '$79.00', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80' }
    ];

    const features = [
        { 
            icon: CheckCircle, 
            title: 'Premium Quality', 
            desc: 'Only the finest materials and equipment for your special event.' 
        },
        { 
            icon: Zap, 
            title: 'Fast Delivery', 
            desc: 'Reliable setup and delivery services to meet your timeline.' 
        },
        { 
            icon: Tag, 
            title: 'Competitive Pricing', 
            desc: 'Affordable rates without compromising on quality or service.' 
        },
        { 
            icon: User, 
            title: 'Expert Team', 
            desc: 'Professional event specialists with years of experience.' 
        }
    ];

    const testimonials = [
        { 
            name: 'Alex Rivera', 
            role: 'Music Enthusiast', 
            image: 'https://images.unsplash.com/photo-1494790108375-5387955cb7ac?auto=format&fit=crop&q=80',
            review: 'The festival experience was incredible! Easy booking and amazing access to all the stages. Will definitely be back next year!' 
        },
        { 
            name: 'Maya Johnson', 
            role: 'Club Hopper', 
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80',
            review: 'Got VIP access to the hottest club in town. The booking process was seamless and the experience was unforgettable.' 
        },
        { 
            name: 'Tyler Chen', 
            role: 'Concert Goer', 
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80',
            review: 'Found tickets to the sold-out concert at a great price. The platform is reliable and the customer service is top-notch.' 
        }
    ];

    const stats = [
        { number: '50K+', label: 'Happy Partygoers' },
        { number: '4.9★', label: 'Rating' },
        { number: '500+', label: 'Events' }
    ];

    return (
        <div className="bg-white">
            {/* ===== HERO SECTION ===== */}
            <section className="relative min-h-screen flex items-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80"
                        alt="Elegant Event Setup"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50"></div>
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
                                    PREMIUM EVENT RENTALS
                                </span>
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-6 leading-tight">
                                Transform Your<br />
                                <span className="text-amber-400">Special Occasion</span>
                            </h1>
                            <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl font-dm">
                                Professional event rental services with premium quality equipment and expert setup for weddings, corporate events, and unforgettable celebrations.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link to="/services" className="bg-amber-500 hover:bg-amber-600 text-white font-dm font-semibold px-8 py-4 rounded-lg transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                    Explore Our Rentals
                                </Link>
                                <Link to="/contact" className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-dm font-semibold px-8 py-4 rounded-lg transition-all duration-300 text-center">
                                    Get Free Quote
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
                                        src="https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?auto=format&fit=crop&q=80"
                                        alt="Event Setup"
                                        className="w-full h-auto rounded-2xl shadow-2xl"
                                    />
                                </div>
                                <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20">
                                    <Tent className="w-14 h-14 text-white" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ===== SERVICES OVERVIEW ===== */}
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
                            Our Event Services
                        </h2>
                        <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
                            Premium event access and experiences for unforgettable nights
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service, i) => (
                            <motion.div
                                key={service.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group border border-gray-100 hover:border-amber-200"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <service.icon className="w-8 h-8 text-amber-600" />
                                </div>
                                <h3 className="text-xl font-playfair font-bold text-gray-900 mb-4">
                                    {service.name}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed font-dm">
                                    {service.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== ABOUT SECTION ===== */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80"
                                    alt="About Our Services"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 bg-gradient-to-br from-amber-600 to-amber-700 text-white p-8 rounded-2xl shadow-2xl border-4 border-white">
                                <p className="text-4xl font-playfair font-bold">15+</p>
                                <p className="text-sm font-dm uppercase tracking-wider">Years Experience</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="mb-6">
                                <span className="text-amber-600 font-dm font-semibold text-sm uppercase tracking-widest">ABOUT ZEST EVENTS</span>
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-gray-900 mb-6">
                                Creating Unforgettable Party Experiences
                            </h2>
                            <p className="text-gray-600 text-lg mb-8 leading-relaxed font-dm">
                                Since 2010, we've been connecting party enthusiasts with the best events, concerts, and nightlife experiences. With over 15 years of experience in the entertainment industry, we bring expertise, passion, and attention to detail to every event.
                            </p>
                            
                            <div className="space-y-4 mb-10">
                                <div className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <CheckCircle className="w-4 h-4 text-amber-600" />
                                    </div>
                                    <span className="text-gray-600 font-dm">Curated selection of premium events</span>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <CheckCircle className="w-4 h-4 text-amber-600" />
                                    </div>
                                    <span className="text-gray-600 font-dm">Easy booking and instant ticket delivery</span>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <CheckCircle className="w-4 h-4 text-amber-600" />
                                    </div>
                                    <span className="text-gray-600 font-dm">Personalized event recommendations</span>
                                </div>
                            </div>

                            <Link to="/about" className="inline-flex items-center bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-dm font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                Learn More About Us
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ===== CATEGORIES SECTION ===== */}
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
                            Event Categories
                        </h2>
                        <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
                            Discover the hottest event categories for your next night out
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {categories.map((category, i) => (
                            <motion.div
                                key={category.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="relative h-96 rounded-3xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
                            >
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-8">
                                    <h3 className="text-2xl font-playfair font-bold text-white mb-2">
                                        {category.name}
                                    </h3>
                                    <p className="text-white/80 text-sm font-dm">
                                        {category.count} items available
                                    </p>
                                </div>
                                <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                                    <ArrowRight className="w-5 h-5 text-white" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FEATURED PRODUCTS ===== */}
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
                            Featured Events
                        </h2>
                        <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
                            Our most popular events and exclusive experiences
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product, i) => (
                            <motion.div
                                key={product.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group border border-gray-100 hover:border-amber-200"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                                    <button className="absolute bottom-4 left-4 right-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white py-3 text-sm font-dm font-semibold rounded-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:shadow-xl">
                                        Rent Now
                                    </button>
                                </div>
                                <div className="p-6">
                                    <span className="text-amber-600 text-xs font-dm font-semibold uppercase tracking-wider">
                                        {product.category}
                                    </span>
                                    <h3 className="text-lg font-playfair font-bold text-gray-900 mt-2 mb-3">
                                        {product.name}
                                    </h3>
                                    <p className="text-amber-600 font-playfair font-bold text-xl">
                                        {product.price}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== DARK CTA SECTION ===== */}
            <section className="py-24 bg-gradient-to-r from-gray-900 to-gray-800 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&q=80"
                        alt="Event Background"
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
                            Ready to Make Your Event Special?
                        </h2>
                        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto font-dm">
                            Let our expert team help you create an unforgettable experience with premium rentals and professional service.
                        </p>
                        <Link to="/contact" className="inline-flex items-center bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-dm font-semibold px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                            Get Started Today
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* ===== FEATURES SECTION ===== */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, i) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="text-center group"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <feature.icon className="w-8 h-8 text-amber-600" />
                                </div>
                                <h3 className="text-xl font-playfair font-bold text-gray-900 mb-4">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed font-dm">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== STATS SECTION ===== */}
            <section className="py-20 bg-gradient-to-r from-amber-50 to-amber-100">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="text-center"
                            >
                                <p className="text-5xl font-playfair font-bold text-amber-600 mb-3">{stat.number}</p>
                                <p className="text-gray-600 font-dm font-semibold uppercase tracking-wider">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== TESTIMONIALS SECTION ===== */}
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
                            What Partygoers Say
                        </h2>
                        <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
                            Hear from our community of party enthusiasts
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, i) => (
                            <motion.div
                                key={testimonial.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                            >
                                <div className="flex items-center mb-6">
                                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-200 mr-4">
                                        <img 
                                            src={testimonial.image} 
                                            alt={testimonial.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-lg font-playfair font-bold text-gray-900">
                                            {testimonial.name}
                                        </h4>
                                        <p className="text-amber-600 text-sm font-dm">
                                            {testimonial.role}
                                        </p>
                                    </div>
                                    <Quote className="w-6 h-6 text-amber-500" />
                                </div>
                                <p className="text-gray-600 italic leading-relaxed font-dm mb-4">
                                    "{testimonial.review}"
                                </p>
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FINAL CTA BANNER ===== */}
            <section className="py-24 bg-gradient-to-r from-amber-600 to-amber-700 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjQiPjxwYXRoIGQ9Ik0zNiAzNGgtNGgtMnY0aDJ2LTR6bTAgMzBIMzJ2LTRoLTR2Mkg2di0yaDR2LTRoMnY0aDR2MnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
                </div>
                
                <div className="relative max-w-4xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-white mb-6">
                            Let's Plan Your Perfect Event
                        </h2>
                        <p className="text-amber-100 text-lg mb-10 max-w-2xl mx-auto font-dm">
                            Contact us today for a free consultation and custom quote for your special occasion.
                        </p>
                        <Link to="/contact" className="inline-flex items-center bg-white text-amber-600 hover:bg-gray-100 font-dm font-semibold px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                            Request Free Quote
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* ===== EVENTS SECTION (Preserve existing functionality) ===== */}
            {events.length > 0 && (
                <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-20">
                            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-gray-900 mb-6">
                                Hot Events
                            </h2>
                            <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
                                Discover trending parties and exclusive events
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {loading ? (
                                [1, 2, 3].map(n => <EventCardSkeleton key={n} />)
                            ) : (
                                events.slice(0, 6).map(event => (
                                    <motion.div
                                        key={event.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        <EventCard event={event} />
                                    </motion.div>
                                ))
                            )}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default Home;