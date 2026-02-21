import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, Calendar, MapPin, XCircle, ChevronRight, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { bookingService } from '../api/bookingService';
import { eventService } from '../api/eventService';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const MyBookings = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [events, setEvents] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchBookings();
        }
    }, [user]);

    const fetchBookings = async () => {
        try {
            const bookingData = await bookingService.getUserBookings(user.userId);
            setBookings(bookingData);

            // Fetch event details for each booking to show titles/images
            const eventData = await eventService.getAllEvents();
            const eventMap = eventData.reduce((acc, curr) => {
                acc[curr.id] = curr;
                return acc;
            }, {});
            setEvents(eventMap);
        } catch (error) {
            toast.error('Failed to load your bookings');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (bookingId) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;

        try {
            await bookingService.cancelBooking(bookingId, user.userId);
            toast.success('Booking cancelled successfully');
            fetchBookings(); // Refresh list
        } catch (error) {
            toast.error(error.response?.data?.message || 'Cancellation failed');
        }
    };

    if (loading) return <div className="p-20 flex justify-center"><div className="w-10 h-10 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" /></div>;

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-pink-500/10 flex items-center justify-center">
                    <Ticket className="w-6 h-6 text-pink-500" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-white">My Tickets</h1>
                    <p className="text-slate-400">Manage your event bookings and history</p>
                </div>
            </div>

            <AnimatePresence mode="popLayout">
                {bookings.length > 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-4"
                    >
                        {bookings.map((booking) => {
                            const eventInfo = events[booking.eventId];
                            const isCancelled = booking.status === 'CANCELLED';

                            return (
                                <motion.div
                                    key={booking.id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className={`glass-card p-6 flex flex-col md:flex-row gap-6 relative overflow-hidden ${isCancelled ? 'opacity-60' : ''}`}
                                >
                                    {/* Event Thumbnail */}
                                    <div className="w-full md:w-32 h-32 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                                        {eventInfo?.imageUrl ? (
                                            <img src={eventInfo.imageUrl} className="w-full h-full object-cover" alt="" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-700">
                                                <Calendar className="w-8 h-8" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Details */}
                                    <div className="flex-grow space-y-2">
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-xl font-bold text-white">
                                                {eventInfo?.title || 'Loading event...'}
                                            </h3>
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isCancelled ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-secondary/10 text-secondary border border-secondary/20'
                                                }`}>
                                                {booking.status}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-slate-400">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-pink-500/50" />
                                                <span>{eventInfo ? format(new Date(eventInfo.eventDate), 'PPP') : '...'}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MapPin className="w-4 h-4 text-pink-500/50" />
                                                <span className="line-clamp-1">{eventInfo?.location || '...'}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Ticket className="w-4 h-4 text-pink-500/50" />
                                                <span>{booking.quantity} Ticket{booking.quantity > 1 ? 's' : ''}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-3 pt-4 md:pt-0 md:border-l md:border-white/5 md:pl-6">
                                        {!isCancelled && (
                                            <button
                                                onClick={() => handleCancel(booking.id)}
                                                className="flex flex-col items-center gap-1 text-slate-500 hover:text-red-500 transition-colors"
                                                title="Cancel Booking"
                                            >
                                                <XCircle className="w-6 h-6" />
                                                <span className="text-[10px] font-bold">CANCEL</span>
                                            </button>
                                        )}
                                        <Link
                                            to={`/events/${booking.eventId}`}
                                            className="flex flex-col items-center gap-1 text-slate-500 hover:text-pink-500 transition-colors"
                                        >
                                            <ChevronRight className="w-6 h-6" />
                                            <span className="text-[10px] font-bold">DETAILS</span>
                                        </Link>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-20 glass-card"
                    >
                        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                            <AlertCircle className="w-10 h-10 text-slate-600" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">No bookings yet</h3>
                        <p className="text-slate-400 text-center max-w-xs mb-8">
                            Looks like you haven't reserved your spot for any events.
                        </p>
                        <Link to="/" className="btn-primary">
                            Discover Events
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MyBookings;
