import React, { useState } from 'react';
import { Plus, Image as ImageIcon, MapPin, Calendar, Tag, DollarSign, Users, Info, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { eventService } from '../api/eventService';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const CreateEvent = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Music',
        location: '',
        eventDate: '',
        totalSeats: 100,
        price: 0,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'totalSeats' || name === 'price' ? parseFloat(value) : value
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Create the event instance
            const eventData = {
                ...formData,
                availableSeats: formData.totalSeats,
                eventDate: new Date(formData.eventDate).toISOString().slice(0, 19)
            };

            const newEvent = await eventService.createEvent(user.userId, eventData);

            // 2. Upload image if selected
            if (selectedImage) {
                await eventService.uploadImage(newEvent.id, selectedImage);
            }

            toast.success('Event created! Pending admin approval.', {
                duration: 6000,
                icon: '🚀',
            });
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create event');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-pink-500/10 flex items-center justify-center">
                    <Plus className="w-6 h-6 text-pink-500" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-white">Create New Event</h1>
                    <p className="text-slate-400">Host an extraordinary experience for the world</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column: Media & Core Info */}
                <div className="space-y-6">
                    <div className="glass-card p-0 overflow-hidden group relative min-h-[300px] flex items-center justify-center border-dashed border-2 border-white/10 hover:border-pink-500/30 transition-colors">
                        {previewUrl ? (
                            <>
                                <img src={previewUrl} className="w-full h-full object-cover absolute inset-0" alt="Preview" />
                                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/60 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <p className="text-white text-sm font-bold">Change Cover Image</p>
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-col items-center gap-4 text-slate-500">
                                <ImageIcon className="w-12 h-12" />
                                <p className="text-sm">Click to upload cover image</p>
                            </div>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 ml-1">Event Title</label>
                            <input
                                name="title"
                                required
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-3 px-4 text-white focus:border-pink-500/50 transition-all"
                                placeholder="e.g. Electronic Music Night"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 ml-1">Category</label>
                            <div className="relative">
                                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white appearance-none focus:border-pink-500/50 transition-all outline-none"
                                >
                                    <option value="Music">Music</option>
                                    <option value="Conference">Conference</option>
                                    <option value="Workshop">Workshop</option>
                                    <option value="Party">Party</option>
                                    <option value="Sports">Sports</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Logistics & Meta */}
                <div className="space-y-6">
                    <div className="glass-card p-6 space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 ml-1 flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-pink-500" /> Location
                            </label>
                            <input
                                name="location"
                                required
                                value={formData.location}
                                onChange={handleChange}
                                className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-3 px-4 text-white focus:border-pink-500/50 transition-all"
                                placeholder="Venue name or city"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 ml-1 flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-pink-500" /> Date & Time
                            </label>
                            <input
                                name="eventDate"
                                type="datetime-local"
                                required
                                value={formData.eventDate}
                                onChange={handleChange}
                                className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-3 px-4 text-white focus:border-pink-500/50 transition-all"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400 ml-1 flex items-center gap-2">
                                    <Users className="w-4 h-4 text-pink-500" /> Total Capacity
                                </label>
                                <input
                                    name="totalSeats"
                                    type="number"
                                    required
                                    min="1"
                                    value={formData.totalSeats}
                                    onChange={handleChange}
                                    className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-3 px-4 text-white focus:border-pink-500/50 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400 ml-1 flex items-center gap-2">
                                    <DollarSign className="w-4 h-4 text-pink-500" /> Ticket Price
                                </label>
                                <input
                                    name="price"
                                    type="number"
                                    required
                                    min="0"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={handleChange}
                                    className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-3 px-4 text-white focus:border-pink-500/50 transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 ml-1 flex items-center gap-2">
                                <Info className="w-4 h-4 text-pink-500" /> Description
                            </label>
                            <textarea
                                name="description"
                                required
                                rows="4"
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-3 px-4 text-white focus:border-pink-500/50 transition-all resize-none"
                                placeholder="Share more about the party features, special DJs, or lineup..."
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-4 flex items-center justify-center gap-3 font-bold text-lg"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Spreading the Zest...
                            </>
                        ) : (
                            <>
                                <Plus className="w-5 h-5" />
                                Launch Event
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateEvent;
