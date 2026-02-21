import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Users, Calendar, Target, Award, ArrowRight, CheckCircle, Heart, Star, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
    const teamMembers = [
        {
            name: 'Michael Anderson',
            role: 'Founder & CEO',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80',
            experience: '15+ years'
        },
        {
            name: 'Sarah Johnson',
            role: 'Event Director',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&q=80',
            experience: '12+ years'
        },
        {
            name: 'David Chen',
            role: 'Operations Manager',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80',
            experience: '10+ years'
        }
    ];

    const values = [
        {
            icon: Sparkles,
            title: 'Excellence',
            desc: 'We pursue the highest standards in every piece of equipment and every service we deliver.'
        },
        {
            icon: Users,
            title: 'Partnership',
            desc: 'We work alongside you as true partners, understanding your vision and making it a reality.'
        },
        {
            icon: Target,
            title: 'Innovation',
            desc: 'We continuously upgrade our inventory and processes to stay ahead of industry trends.'
        }
    ];

    const stats = [
        { number: '500+', label: 'Events Hosted' },
        { number: '98%', label: 'Client Satisfaction' },
        { number: '15+', label: 'Years Experience' },
        { number: '50+', label: 'Team Members' }
    ];

    return (
        <div className="bg-white">
            {/* About Hero Section */}
            <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80"
                        alt="About Hero"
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
                                ABOUT US
                            </span>
                        </div>
                        <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6">
                            Our <span className="text-amber-400">Story</span>
                        </h1>
                        <p className="text-gray-200 text-lg md:text-xl max-w-3xl mx-auto font-dm">
                            Since 2010, we've been the silent partners behind the most prestigious events, providing top-tier rentals that turn visions into reality.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80"
                                    alt="Our Story"
                                    className="w-full h-[500px] object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 bg-gradient-to-br from-amber-600 to-amber-700 text-white p-8 rounded-2xl shadow-2xl border-4 border-white">
                                <p className="text-4xl font-playfair font-bold">15+</p>
                                <p className="text-sm font-dm uppercase tracking-wider">Years of Excellence</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="mb-6">
                                <span className="text-amber-600 font-dm font-semibold text-sm uppercase tracking-widest">OUR MISSION</span>
                            </div>
                            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                                Experience Redefined
                            </h2>
                            <p className="text-gray-600 text-base leading-relaxed mb-6 font-dm">
                                At Zest, we believe that every event is a canvas for memories. Our mission is to provide the highest quality rental equipment and professional management services to ensure your celebration is seamless and spectacular.
                            </p>
                            <p className="text-gray-600 text-base leading-relaxed mb-10 font-dm">
                                From intimate dinner parties to grand corporate galas, we bring precision, creativity, and care to every detail.
                            </p>

                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { icon: Award, title: 'Quality', desc: 'Premium Equipment' },
                                    { icon: Calendar, title: 'Reliability', desc: 'Perfect Timing' },
                                    { icon: Users, title: 'Support', desc: 'Expert Assistance' },
                                    { icon: Target, title: 'Precision', desc: 'Detail Oriented' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                            <item.icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="text-gray-900 font-dm font-bold text-sm">{item.title}</h4>
                                            <p className="text-gray-500 text-xs font-dm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-gradient-to-br from-amber-50 to-white">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-20"
                    >
                        <div className="mb-6">
                            <span className="text-amber-600 font-dm font-semibold text-sm uppercase tracking-widest">WHAT WE STAND FOR</span>
                        </div>
                        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Our Core Values
                        </h2>
                        <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
                            The principles that guide everything we do
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((val, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group text-center"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <val.icon className="w-8 h-8 text-amber-600" />
                                </div>
                                <h4 className="font-playfair text-xl font-bold text-gray-900 mb-4">{val.title}</h4>
                                <p className="text-gray-600 text-sm leading-relaxed font-dm">{val.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-gradient-to-r from-amber-600 to-amber-700 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjQiPjxwYXRoIGQ9Ik0zNiAzNGgtNGgtMnY0aDJ2LTR6bTAgMzBIMzJ2LTRoLTR2Mkg2di0yaDR2LTRoMnY0aDR2MnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
                </div>
                
                <div className="max-w-5xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                        {stats.map((stat, i) => (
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

            {/* Team Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-20"
                    >
                        <div className="mb-6">
                            <span className="text-amber-600 font-dm font-semibold text-sm uppercase tracking-widest">MEET OUR TEAM</span>
                        </div>
                        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            The People Behind Zest
                        </h2>
                        <p className="text-gray-600 text-lg max-w-3xl mx-auto font-dm">
                            Our dedicated team of event professionals ready to make your vision a reality
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {teamMembers.map((member, i) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                            >
                                <div className="relative mb-6">
                                    <div className="w-32 h-32 rounded-full overflow-hidden mx-auto border-4 border-amber-200 shadow-lg">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
                                        <Shield className="w-5 h-5 text-white" />
                                    </div>
                                </div>
                                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">
                                    {member.name}
                                </h3>
                                <p className="text-amber-600 font-dm font-semibold mb-3">
                                    {member.role}
                                </p>
                                <p className="text-gray-500 text-sm font-dm">
                                    {member.experience} experience
                                </p>
                                <div className="flex justify-center mt-4 space-x-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-r from-gray-900 to-gray-800 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&q=80"
                        alt="Event Background"
                        className="w-full h-full object-cover opacity-20"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 to-transparent"></div>
                
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
                            Let's Create Something Amazing Together
                        </h2>
                        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto font-dm">
                            Ready to bring your event vision to life? Our expert team is here to help you every step of the way.
                        </p>
                        <Link 
                            to="/contact" 
                            className="inline-flex items-center bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-dm font-semibold px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            Get In Touch
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;
