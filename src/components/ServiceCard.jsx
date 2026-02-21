import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const ServiceCard = ({ service }) => {
    const { title, count, icon: Icon, image, color } = service;

    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-lg"
        >
            {/* Background Image */}
            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                {/* Top: Icon */}
                <div>
                    <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                        {Icon && <Icon className="w-7 h-7 text-white" />}
                    </div>
                </div>

                {/* Bottom: Info */}
                <div>
                    <p className="text-primary text-[11px] font-dm font-semibold uppercase tracking-[0.2em] mb-2">
                        {count} Items Available
                    </p>
                    <h3 className="font-playfair text-3xl font-bold text-white mb-4 leading-tight">
                        {title}
                    </h3>
                    <div className="flex items-center gap-3 group/btn">
                        <span className="text-sm font-dm font-semibold text-white/80 uppercase tracking-wider group-hover:text-primary transition-colors">
                            Explore Category
                        </span>
                        <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                            <ArrowRight className="w-4 h-4 text-white" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom accent bar */}
            <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary transition-all duration-500 group-hover:w-full" />
        </motion.div>
    );
};

export default ServiceCard;
