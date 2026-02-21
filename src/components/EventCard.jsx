import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Clock, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

const EventCard = ({ event }) => {
    const {
        id,
        title,
        description,
        imageUrl,
        eventDate,
        location,
        price,
        capacity,
        category,
        status,
    } = event;

    const formattedDate = eventDate ? format(new Date(eventDate), 'MMM dd, yyyy') : 'TBA';

    return (
        <Link to={`/events/${id}`}>
            <div className="product-card h-full">
                {/* Image */}
                <div className="relative overflow-hidden h-[220px]">
                    <img
                        src={imageUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80'}
                        alt={title}
                        className="w-full h-full object-cover img-zoom"
                    />
                    {/* Status badge */}
                    {status && status !== 'APPROVED' && (
                        <div className="absolute top-3 right-3">
                            <span className={`text-[10px] font-dm font-bold uppercase tracking-wider px-3 py-1.5 rounded-md ${status === 'PENDING' ? 'bg-amber-100 text-amber-700' :
                                status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                                    'bg-gray-100 text-gray-700'
                                }`}>
                                {status === 'PENDING' ? 'Coming Soon' : status}
                            </span>
                        </div>
                    )}
                    {/* Category tag */}
                    {category && (
                        <div className="absolute top-3 left-3">
                            <span className="bg-primary text-white text-[10px] font-dm font-semibold uppercase tracking-wider px-3 py-1.5 rounded-md">
                                {category}
                            </span>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-5">
                    <div className="flex items-center gap-3 text-xs text-gray-400 font-dm mb-3">
                        <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {formattedDate}
                        </span>
                        {location && (
                            <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" /> {location}
                            </span>
                        )}
                    </div>

                    <h3 className="font-playfair text-lg font-semibold text-secondary mb-2 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                        {title}
                    </h3>

                    {description && (
                        <p className="text-gray-400 text-sm line-clamp-2 mb-4 font-dm">{description}</p>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <div>
                            {price != null && (
                                <span className="text-secondary font-dm font-bold text-lg">
                                    ${price.toFixed ? price.toFixed(2) : price}
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                            {capacity && (
                                <span className="flex items-center gap-1">
                                    <Users className="w-3 h-3" /> {capacity}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default EventCard;
