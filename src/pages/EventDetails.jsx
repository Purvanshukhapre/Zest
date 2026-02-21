import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Users, ShieldCheck, Ticket, Info, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { eventService } from '../api/eventService';
import { bookingService } from '../api/bookingService';
import { useAuth } from '../contexts/AuthContext';
import { EventDetailsSkeleton } from '../components/Skeletons';
import toast from 'react-hot-toast';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isUser } = useAuth();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [timeLeft, setTimeLeft] = useState({});

    useEffect(() => {
        fetchEventDetails();
    }, [id]);

    useEffect(() => {
        if (!event) return;
        const timer = setInterval(() => {
            const difference = +new Date(event.eventDate) - +new Date();
            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            }
        }, 1000);
        return () => clearInterval(timer);
    }, [event]);

    const fetchEventDetails = async () => {
        try {
            const data = await eventService.getAllEvents();
            const foundEvent = data.find(e => e.id === id || e.eventId === id);
            if (foundEvent) {
                setEvent(foundEvent);
            } else {
                toast.error('Event not found');
                navigate('/');
            }
        } catch (error) {
            toast.error('Failed to fetch event details');
        } finally {
            setTimeout(() => setLoading(false), 800);
        }
    };

    const handleBooking = async () => {
        if (!user) {
            toast('Please login to book tickets', { icon: '🔐' });
            navigate('/login');
            return;
        }

        if (quantity > event.availableSeats) {
            toast.error('Not enough seats available');
            return;
        }

        setBookingLoading(true);
        try {
            await bookingService.bookEvent(user.userId, event.id, quantity);
            toast.success('Tickets booked successfully! View them in "My Bookings"', {
                duration: 5000,
                icon: '🎟️',
            });
            fetchEventDetails();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Booking failed');
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) return (
        <div className="max-w-7xl mx-auto px-6 py-24">
            <EventDetailsSkeleton />
        </div>
    );

    const isSoldOut = event.availableSeats === 0;

    return (
        <div className="pb-32">
            {/* Header / Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-end">
                <div className="absolute inset-0">
                    <img
                        src={event.imageUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80'}
                        className="w-full h-full object-cover"
                        alt={event.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                </div>

                <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col gap-6"
                    >
                        <div className="flex items-center gap-4">
                            <span className="px-4 py-1.5 rounded-full bg-pink-500 text-white font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center gap-2">
                                <Ticket className="w-3 h-3" /> {event.category}
                            </span>
                            <span className="text-white/60 font-bold text-[10px] uppercase tracking-widest">Premium Event</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-white leading-[0.95] tracking-tighter uppercase italic">{event.title}</h1>
                        <div className="flex flex-wrap gap-8">
                            {[
                                { icon: Calendar, text: format(new Date(event.eventDate), 'PPP') },
                                { icon: Clock, text: format(new Date(event.eventDate), 'p') },
                                { icon: MapPin, text: event.location },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-2 text-slate-300">
                                    <item.icon className="w-4 h-4 text-pink-500" />
                                    <span className="text-sm font-bold uppercase tracking-tight">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Left: Info */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Countdown */}
                        {timeLeft.days !== undefined && (
                            <div className="glass-card p-10 flex flex-col md:flex-row items-center justify-between gap-8 border-pink-500/20">
                                <div>
                                    <span className="text-pink-500 font-extrabold text-[10px] uppercase tracking-[0.3em] mb-2 block">Event Starts In</span>
                                    <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">Hurry Before <br />Tickets End</h3>
                                </div>
                                <div className="flex gap-6">
                                    {[
                                        { label: 'Days', val: timeLeft.days },
                                        { label: 'Hrs', val: timeLeft.hours },
                                        { label: 'Min', val: timeLeft.minutes },
                                        { label: 'Sec', val: timeLeft.seconds },
                                    ].map((unit, i) => (
                                        <div key={i} className="text-center">
                                            <div className="text-4xl font-black text-white leading-none mb-1">{unit.val}</div>
                                            <div className="text-[10px] font-bold text-pink-500 uppercase tracking-widest">{unit.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="space-y-8">
                            <div className="flex items-center gap-2">
                                <span className="w-12 h-0.5 bg-pink-500" />
                                <span className="text-pink-500 font-bold tracking-[0.3em] uppercase text-xs">Event Details</span>
                            </div>
                            <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">About The Event</h2>
                            <p className="text-slate-400 text-lg leading-relaxed whitespace-pre-line font-medium italic opacity-80">
                                {event.description}
                            </p>
                        </div>

                        {/* Amenities / Features */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {[
                                { title: 'Premium Seating', icon: Ticket },
                                { title: 'VIP Access', icon: ShieldCheck },
                                { title: 'Food & Drinks', icon: Info },
                            ].map((item, i) => (
                                <div key={i} className="glass-card p-6 flex flex-col gap-4 text-center items-center group cursor-default">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-pink-500 transition-colors">
                                        <item.icon className="w-6 h-6 text-pink-500 group-hover:text-white transition-colors" />
                                    </div>
                                    <span className="text-xs font-bold text-white uppercase tracking-widest">{item.title}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Booking */}
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card sticky top-32 p-8 border-pink-500/30 shadow-2xl shadow-pink-500/10 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 blur-3xl rounded-full -mr-16 -mt-16" />

                            <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
                                <span className="text-slate-500 font-black uppercase text-[10px] tracking-[0.2em]">Standard Entry</span>
                                <div className="text-right">
                                    <span className="text-4xl font-black text-white tracking-tighter italic">${event.price}</span>
                                    <p className="text-[10px] text-pink-500 font-bold uppercase tracking-widest mt-1">Limited Seats</p>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-slate-400 font-bold uppercase tracking-widest italic">Availability</span>
                                    {isSoldOut ? (
                                        <span className="text-red-500 font-black uppercase tracking-widest text-[10px] px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20">Sold Out</span>
                                    ) : (
                                        <div className="text-right">
                                            <span className="text-pink-500 font-black text-lg">{event.availableSeats}</span>
                                            <span className="text-slate-500 font-bold ml-1 uppercase text-[10px] tracking-widest italic">spots remaining</span>
                                        </div>
                                    )}
                                </div>

                                {!isSoldOut && (
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex justify-between">
                                            <span>Quantity</span>
                                            <span>Subtotal: ${(quantity * event.price).toFixed(2)}</span>
                                        </label>
                                        <div className="flex items-center bg-white/5 border border-white/10 rounded-[1.25rem] p-1.5 focus-within:border-pink-500/50 transition-colors">
                                            <button
                                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                className="w-12 h-12 rounded-xl hover:bg-white/5 text-xl text-white flex items-center justify-center transition-colors font-black"
                                            >-</button>
                                            <span className="flex-grow text-center font-black text-xl text-white">{quantity}</span>
                                            <button
                                                onClick={() => setQuantity(Math.min(event.availableSeats, quantity + 1))}
                                                className="w-12 h-12 rounded-xl hover:bg-white/5 text-xl text-white flex items-center justify-center transition-colors font-black"
                                            >+</button>
                                        </div>
                                    </div>
                                )}

                                <button
                                    onClick={handleBooking}
                                    disabled={isSoldOut || bookingLoading || (user && !isUser)}
                                    className="w-full btn-primary py-5 rounded-[1.25rem] flex items-center justify-center gap-3 font-black text-sm uppercase tracking-widest shadow-xl shadow-pink-500/20 active:scale-[0.98] transition-all group"
                                >
                                    {bookingLoading ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : isSoldOut ? (
                                        'No Tickets Left'
                                    ) : user && !isUser ? (
                                        'Client Access Only'
                                    ) : (
                                        <>Reserve Your Spot <ArrowLeft className="w-5 h-5 rotate-180 group-hover:translate-x-1 transition-transform" /></>
                                    )}
                                </button>

                                <div className="flex items-start gap-3 p-5 rounded-2xl bg-white/5 border border-white/5 text-[10px] text-slate-500 leading-relaxed font-bold uppercase tracking-wider">
                                    <ShieldCheck className="w-5 h-5 text-secondary flex-shrink-0" />
                                    <p>Encrypted Transaction. Tickets available instantly after successful reservation.</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
