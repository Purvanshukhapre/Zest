import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  ArrowRight, 
  MessageCircle, 
  User, 
  Building 
} from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Simulate form submission
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Location',
      description: '123 Party Street, Music City, MC 12345',
      link: 'https://maps.google.com'
    },
    {
      icon: Phone,
      title: 'Phone Number',
      description: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: Mail,
      title: 'Email Address',
      description: 'info@zestevents.com',
      link: 'mailto:info@zestevents.com'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      description: 'Mon-Fri: 9AM - 6PM, Sat-Sun: 10AM - 8PM',
      link: null
    }
  ];

  return (
    <div className="bg-white">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1511569708112-0d4051333e2a?auto=format&fit=crop&q=80"
            alt="Event Lighting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen">
            {/* Left Content */}
            <div className="text-center lg:text-left pt-20 lg:pt-0">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-amber-500/20 text-amber-400 text-sm font-semibold rounded-full border border-amber-400/30 backdrop-blur-sm">
                  GET IN TOUCH
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-6 leading-tight">
                Let's Discuss Your <span className="text-amber-400">Next Event</span>
              </h1>
              <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl font-dm">
                Have questions about our party events or need custom event planning? 
                Reach out to our team and we'll help make your next night unforgettable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/events" className="bg-amber-500 hover:bg-amber-600 text-white font-dm font-semibold px-8 py-4 rounded-lg transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  Browse Events
                </Link>
                <Link to="tel:+15551234567" className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-dm font-semibold px-8 py-4 rounded-lg transition-all duration-300 text-center">
                  Call Us
                </Link>
              </div>
            </div>

            {/* Right Side - Contact Info Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-playfair font-bold text-lg mb-1">
                        {info.title}
                      </h3>
                      {info.link ? (
                        <a 
                          href={info.link} 
                          className="text-gray-200 font-dm hover:text-amber-400 transition-colors"
                        >
                          {info.description}
                        </a>
                      ) : (
                        <p className="text-gray-200 font-dm">
                          {info.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT FORM SECTION ===== */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-gray-900 mb-6">
              Send Us a Message
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto font-dm">
              Have specific event inquiries or partnership proposals? Fill out the form below and our team will get back to you promptly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-dm font-medium mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-dm font-medium mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  placeholder="Enter your email address"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-dm font-medium mb-2">
                <Building className="w-4 h-4 inline mr-2" />
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                placeholder="What is this regarding?"
              />
            </div>

            <div className="mb-8">
              <label className="block text-gray-700 font-dm font-medium mb-2">
                <MessageCircle className="w-4 h-4 inline mr-2" />
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all resize-none"
                placeholder="Tell us about your event needs or inquiry..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-dm font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
            >
              Send Message
              <Send className="w-5 h-5 ml-2" />
            </button>
          </form>
        </div>
      </section>

      {/* ===== MAP SECTION ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-gray-900 mb-6">
              Visit Our Office
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
              Come see our event planning headquarters and meet our passionate team
            </p>
          </div>

          <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center border-2 border-dashed border-gray-300">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-600 font-dm">Interactive Map Location</p>
              <p className="text-gray-500 text-sm mt-2">123 Party Street, Music City, MC 12345</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-24 bg-gradient-to-r from-amber-600 to-amber-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjQiPjxwYXRoIGQ9Ik0zNiAzNGgtNGgtMnY0aDJ2LTR6bTAgMzBIMzJ2LTRoLTR2Mkg2di0yaDR2LTRoMnY0aDR2MnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-white mb-6">
              Ready to Plan Your Event?
            </h2>
            <p className="text-amber-100 text-lg mb-10 max-w-2xl mx-auto font-dm">
              Contact us today for a free consultation and custom quote for your special occasion.
            </p>
            <Link to="/contact" className="inline-flex items-center bg-white text-amber-600 hover:bg-gray-100 font-dm font-semibold px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Get Started Today
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;