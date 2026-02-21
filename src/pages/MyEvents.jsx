import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, TrendingUp, Users, DollarSign, Calendar, MapPin, Edit, Trash2, AlertCircle } from 'lucide-react';
import { eventService } from '../api/eventService';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const MyEvents = () => {
    const { user, isOrganizer, isUser } = useAuth();
    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        if (isOrganizer) {
            fetchOrganizerEvents();
        } else if (isUser) {
            fetchUserBookings();
        }
    }, [user, isOrganizer, isUser]);

    const fetchOrganizerEvents = async () => {
        try {
            const data = await eventService.getOrganizerEvents(user.userId);
            setEvents(data);
        } catch (error) {
            toast.error('Failed to load your events');
        } finally {
            setLoading(false);
        }
    };

    const fetchUserBookings = async () => {
        try {
            const data = await bookingService.getUserBookings(user.userId);
            setBookings(data);
        } catch (error) {
            toast.error('Failed to load your bookings');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (eventId) => {
        if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) return;
        try {
            await eventService.deleteEvent(eventId);
            toast.success('Event deleted successfully');
            fetchOrganizerEvents();
        } catch (error) {
            toast.error('Failed to delete event');
        }
    };

    if (loading) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <header className="mb-20">
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-12 h-0.5 bg-pink-500" />
                    <span className="text-pink-500 font-bold tracking-[0.3em] uppercase text-xs">
                        {isOrganizer ? 'Organizer Portal' : 'My Dashboard'}
                    </span>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div>
                        <h1 className="text-6xl font-black text-white tracking-tighter uppercase leading-none mb-4 italic">
                            {isOrganizer ? 'MANAGE <span className="text-gradient">EVENTS</span>' : 'YOUR <span className="text-gradient">TICKETS</span>'}
                        </h1>
                        <p className="text-slate-500 font-medium text-lg">
                            {isOrganizer
                                ? 'Track performance and manage your extraordinary event rentals.'
                                : 'Access your booked experiences and digital passes here.'}
                        </p>
                    </div>
                    {isOrganizer && (
                        <Link to="/create-event" className="btn-primary flex items-center gap-3 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs">
                            Create New Event
                        </Link>
                    )}
                </div>
            </header>

            <AnimatePresence mode="popLayout">
                {isOrganizer ? (
                    <div className="grid grid-cols-1 gap-8">
                        {events.length > 0 ? events.map((event) => {
                            const ticketsSold = event.totalSeats - event.availableSeats;
                            const revenue = ticketsSold * event.price;
                            return (
                                <motion.div
                                    key={event.id}
                                    layout
                                    className="glass-card p-10 flex flex-col lg:flex-row gap-10 hover:border-pink-500/20 transition-all group"
                                >
                                    <div className="w-full lg:w-64 h-64 rounded-3xl overflow-hidden relative shadow-2xl">
                                        <img src={event.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                                        <div className="absolute top-4 left-4">
                                            <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-full text-[10px] font-black text-white uppercase tracking-widest border border-white/10">
                                                {event.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex-grow flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4 italic group-hover:text-pink-500 transition-colors">{event.title}</h3>
                                            <div className="flex flex-wrap gap-8 text-slate-400 font-bold text-xs uppercase tracking-widest">
                                                <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-pink-500" /> {new Date(event.eventDate).toLocaleDateString()}</span>
                                                <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-pink-500" /> {event.location}</span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 mt-8 border-t border-white/5">
                                            <div>
                                                <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-1">Tickets Sold</p>
                                                <p className="text-2xl font-black text-white">{ticketsSold} <span className="text-xs text-slate-600">/ {event.totalSeats}</span></p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-1">Revenue</p>
                                                <p className="text-2xl font-black text-secondary">${revenue.toLocaleString()}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-1">Booking Rate</p>
                                                <p className="text-2xl font-black text-white">{((ticketsSold / event.totalSeats) * 100).toFixed(0)}%</p>
                                            </div>
                                            <div className="flex items-center justify-end gap-3">
                                                <button className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-pink-500 text-slate-400 hover:text-white transition-all flex items-center justify-center">
                                                    <Edit className="w-5 h-5" />
                                                </button>
                                                <button onClick={() => handleDelete(event.id)} className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-red-500 text-slate-400 hover:text-white transition-all flex items-center justify-center">
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        }) : (
                            <div className="text-center py-20 glass-card">
                                <AlertCircle className="w-16 h-16 text-slate-700 mx-auto mb-6" />
                                <h3 className="text-2xl font-black text-white uppercase italic mb-8">No Organised Events</h3>
                                <Link to="/create-event" className="btn-primary">Create Your First Event</Link>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {bookings.length > 0 ? bookings.map((booking) => (
                            <motion.div
                                key={booking.bookingId}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="glass-card p-0 overflow-hidden group"
                            >
                                <div className="h-48 relative overflow-hidden">
                                    <img src={booking.eventImageUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                                    <div className="absolute bottom-4 left-6 flex items-center gap-2">
                                        <div className="px-3 py-1 rounded-full bg-pink-500 text-[10px] font-black text-white uppercase tracking-widest">
                                            {booking.quantity} Tickets
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 space-y-6">
                                    <h4 className="text-2xl font-black text-white uppercase tracking-tighter truncate italic">{booking.eventTitle}</h4>
                                    <div className="space-y-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                        <div className="flex items-center gap-3"><Calendar className="w-4 h-4 text-pink-500" /> {booking.eventDate}</div>
                                        <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-pink-500" /> {booking.eventLocation}</div>
                                    </div>
                                    <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Status: <span className="text-secondary ml-1">{booking.status}</span></div>
                                        <button className="text-[10px] font-black text-pink-500 uppercase tracking-widest hover:text-white transition-colors">Download PDF</button>
                                    </div>
                                </div>
                            </motion.div>
                        )) : (
                            <div className="col-span-full text-center py-20 glass-card">
                                <AlertCircle className="w-16 h-16 text-slate-700 mx-auto mb-6" />
                                <h3 className="text-2xl font-black text-white uppercase italic mb-8">No Tickets Found</h3>
                                <Link to="/" className="btn-primary">Explore Upcoming Events</Link>
                            </div>
                        )}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MyEvents;
