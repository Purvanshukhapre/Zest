import React, { useState } from 'react';
import { X, Heart, Share2, Calendar, MapPin, Users, Camera, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  // Gallery images data
  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd81c?auto=format&fit=crop&q=80',
      alt: 'Music Festival Crowd',
      title: 'Summer Music Festival',
      category: 'festivals',
      likes: 124,
      date: 'June 15, 2024',
      location: 'Central Park, NYC',
      attendees: '5,000+'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80',
      alt: 'VIP Concert Experience',
      title: 'VIP Concert Night',
      category: 'concerts',
      likes: 89,
      date: 'July 22, 2024',
      location: 'Madison Square Garden',
      attendees: '800'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80',
      alt: 'Nightclub Party',
      title: 'Exclusive Nightclub Event',
      category: 'nightlife',
      likes: 156,
      date: 'August 5, 2024',
      location: 'Downtown District',
      attendees: '300'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80',
      alt: 'Wedding Reception',
      title: 'Elegant Wedding Reception',
      category: 'private',
      likes: 67,
      date: 'May 18, 2024',
      location: 'Grand Ballroom',
      attendees: '150'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&q=80',
      alt: 'Corporate Event',
      title: 'Corporate Gala Dinner',
      category: 'corporate',
      likes: 45,
      date: 'September 12, 2024',
      location: 'Convention Center',
      attendees: '200'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80',
      alt: 'Birthday Party',
      title: 'Luxury Birthday Celebration',
      category: 'private',
      likes: 92,
      date: 'October 3, 2024',
      location: 'Rooftop Venue',
      attendees: '75'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80',
      alt: 'Outdoor Festival',
      title: 'Outdoor Music Festival',
      category: 'festivals',
      likes: 203,
      date: 'July 8, 2024',
      location: 'Riverside Park',
      attendees: '10,000+'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80',
      alt: 'DJ Performance',
      title: 'Live DJ Performance',
      category: 'nightlife',
      likes: 178,
      date: 'August 19, 2024',
      location: 'Club Underground',
      attendees: '400'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Events', count: galleryImages.length },
    { id: 'festivals', name: 'Festivals', count: galleryImages.filter(img => img.category === 'festivals').length },
    { id: 'concerts', name: 'Concerts', count: galleryImages.filter(img => img.category === 'concerts').length },
    { id: 'nightlife', name: 'Nightlife', count: galleryImages.filter(img => img.category === 'nightlife').length },
    { id: 'private', name: 'Private Events', count: galleryImages.filter(img => img.category === 'private').length },
    { id: 'corporate', name: 'Corporate', count: galleryImages.filter(img => img.category === 'corporate').length }
  ];

  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilter);

  const openImageModal = (image) => {
    setSelectedImage(image);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1514525253161-7a46d19cd81c?auto=format&fit=crop&q=80"
            alt="Gallery Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 text-center py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-amber-500/20 text-amber-400 text-sm font-dm font-semibold rounded-full border border-amber-400/30 backdrop-blur-sm">
                EVENT GALLERY
              </span>
            </div>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6">
              Memorable <span className="text-amber-400">Moments</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl max-w-3xl mx-auto font-dm">
              Relive the magic of our most spectacular events and celebrations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-3 rounded-full font-dm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeFilter === category.id
                    ? 'bg-amber-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-600 border border-gray-200'
                }`}
              >
                <Filter className="w-4 h-4" />
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Event Highlights
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
              Discover the incredible moments captured at our events
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
                onClick={() => openImageModal(image)}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-playfair font-bold text-xl mb-2">{image.title}</h3>
                  <div className="flex items-center gap-4 text-sm font-dm">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {image.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {image.location}
                    </div>
                  </div>
                </div>

                {/* Likes */}
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-1 text-white text-sm">
                    <Heart className="w-4 h-4 fill-current" />
                    <span>{image.likes}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20">
              <Camera className="w-16 h-16 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-playfair font-bold text-gray-400 mb-2">No events found</h3>
              <p className="text-gray-500 font-dm">Try selecting a different category</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-amber-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjQiPjxwYXRoIGQ9Ik0zNiAzNGgtNGgtMnY0aDJ2LTR6bTAgMzBIMzJ2LTRoLTR2Mkg2di0yaDR2LTRoMnY0aDR2MnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
        </div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { number: '500+', label: 'Events Captured' },
              { number: '50K+', label: 'Photos Taken' },
              { number: '15+', label: 'Years Experience' },
              { number: '10K+', label: 'Happy Clients' }
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <p className="font-playfair text-4xl md:text-5xl font-bold text-white mb-3">{stat.number}</p>
                <p className="text-amber-100 font-dm font-medium uppercase tracking-wider text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full max-h-[90vh]">
            <button
              onClick={closeImageModal}
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-3 transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="bg-white rounded-2xl overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <h3 className="font-playfair text-3xl font-bold text-gray-900">
                    {selectedImage.title}
                  </h3>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-amber-600 hover:text-amber-700 font-dm font-semibold">
                      <Heart className="w-5 h-5" />
                      {selectedImage.likes} Likes
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800 font-dm font-semibold">
                      <Share2 className="w-5 h-5" />
                      Share
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-gray-600">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-amber-600" />
                    <div>
                      <p className="font-dm font-semibold text-gray-900">Date</p>
                      <p className="font-dm">{selectedImage.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-amber-600" />
                    <div>
                      <p className="font-dm font-semibold text-gray-900">Location</p>
                      <p className="font-dm">{selectedImage.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-amber-600" />
                    <div>
                      <p className="font-dm font-semibold text-gray-900">Attendees</p>
                      <p className="font-dm">{selectedImage.attendees}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;