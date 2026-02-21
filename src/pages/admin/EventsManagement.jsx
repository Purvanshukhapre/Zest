import React, { useState, useEffect } from 'react';
import { Calendar, Search, Filter, Eye, Edit, Trash2, CheckCircle, XCircle, Clock, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import AdminNavbar from '../../components/AdminNavbar';

// Mock events data
const mockEvents = [
    {
        eventId: 'event-001',
        title: 'Summer Music Festival 2024',
        description: 'Annual summer music festival featuring top artists',
        organizer: 'Music Festival Group',
        organizerId: 'org-004',
        category: 'Music',
        location: 'Central Park, New York',
        startDate: '2024-06-15T18:00:00Z',
        endDate: '2024-06-15T23:00:00Z',
        status: 'PENDING',
        maxAttendees: 5000,
        price: 89.99,
        images: ['https://example.com/event1.jpg'],
        tags: ['music', 'festival', 'summer'],
        createdAt: '2024-05-20T10:30:00Z'
    },
    {
        eventId: 'event-002',
        title: 'Tech Conference 2024',
        description: 'Latest innovations in technology and AI',
        organizer: 'Corporate Connect Pro',
        organizerId: 'org-003',
        category: 'Technology',
        location: 'Convention Center, San Francisco',
        startDate: '2024-07-10T09:00:00Z',
        endDate: '2024-07-12T17:00:00Z',
        status: 'APPROVED',
        maxAttendees: 1200,
        price: 299.99,
        images: ['https://example.com/event2.jpg'],
        tags: ['technology', 'conference', 'AI'],
        createdAt: '2024-05-18T14:45:00Z'
    },
    {
        eventId: 'event-003',
        title: 'Art Exhibition Opening',
        description: 'Contemporary art showcase by emerging artists',
        organizer: 'Art & Culture Collective',
        organizerId: 'org-005',
        category: 'Arts',
        location: 'Downtown Gallery, Chicago',
        startDate: '2024-06-05T19:00:00Z',
        endDate: '2024-06-05T22:00:00Z',
        status: 'REJECTED',
        maxAttendees: 300,
        price: 25.00,
        images: ['https://example.com/event3.jpg'],
        tags: ['art', 'exhibition', 'culture'],
        createdAt: '2024-05-15T09:15:00Z'
    },
    {
        eventId: 'event-004',
        title: 'Sports Championship Finals',
        description: 'Championship finals with live commentary',
        organizer: 'Sports Events Network',
        organizerId: 'org-006',
        category: 'Sports',
        location: 'Stadium Arena, Los Angeles',
        startDate: '2024-06-22T20:00:00Z',
        endDate: '2024-06-22T23:30:00Z',
        status: 'APPROVED',
        maxAttendees: 8000,
        price: 75.00,
        images: ['https://example.com/event4.jpg'],
        tags: ['sports', 'championship', 'live'],
        createdAt: '2024-05-10T16:20:00Z'
    },
    {
        eventId: 'event-005',
        title: 'Food & Wine Festival',
        description: 'Premium culinary experience with wine tasting',
        organizer: 'Event Masters Inc',
        organizerId: 'org-001',
        category: 'Food & Drink',
        location: 'Riverside Pavilion, Miami',
        startDate: '2024-07-05T12:00:00Z',
        endDate: '2024-07-05T21:00:00Z',
        status: 'PENDING',
        maxAttendees: 2000,
        price: 125.00,
        images: ['https://example.com/event5.jpg'],
        tags: ['food', 'wine', 'festival'],
        createdAt: '2024-05-22T11:30:00Z'
    }
];

const EventsManagement = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterCategory, setFilterCategory] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const eventsPerPage = 6;

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 800));
            
            setEvents(mockEvents);
            toast.success('Events loaded successfully');
        } catch (error) {
            console.error('Error fetching events:', error);
            toast.error('Failed to load events');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (eventId, newStatus) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            
            setEvents(prev => prev.map(event => 
                event.eventId === eventId 
                    ? { ...event, status: newStatus }
                    : event
            ));
            
            toast.success(`Event ${newStatus.toLowerCase()} successfully`);
        } catch (error) {
            console.error('Error updating event status:', error);
            toast.error('Failed to update event status');
        }
    };

    // Filter and search events
    const filteredEvents = events.filter(event => {
        const matchesSearch = event.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            event.organizer?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            event.category?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = filterStatus === 'all' || event.status === filterStatus.toUpperCase();
        const matchesCategory = filterCategory === 'all' || event.category === filterCategory;
        
        return matchesSearch && matchesStatus && matchesCategory;
    });

    // Pagination
    const indexOfLastEvent = currentPage * eventsPerPage;
    const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
    const currentEvents = filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent);
    const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);

    const getStatusColor = (status) => {
        switch (status) {
            case 'APPROVED': return 'bg-green-500/20 text-green-400';
            case 'PENDING': return 'bg-yellow-500/20 text-yellow-400';
            case 'REJECTED': return 'bg-red-500/20 text-red-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    const getCategoryColor = (category) => {
        const colors = {
            'Music': 'bg-purple-500/20 text-purple-400',
            'Technology': 'bg-blue-500/20 text-blue-400',
            'Arts': 'bg-pink-500/20 text-pink-400',
            'Sports': 'bg-green-500/20 text-green-400',
            'Food & Drink': 'bg-orange-500/20 text-orange-400'
        };
        return colors[category] || 'bg-gray-500/20 text-gray-400';
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900">
                <AdminNavbar />
                <div className="flex items-center justify-center h-64">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-400">Loading events...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900">
            <AdminNavbar />
            
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-white">Events Management</h1>
                            <p className="text-gray-400 mt-2">Manage and moderate all platform events</p>
                        </div>
                        <div className="flex space-x-3">
                            <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors">
                                Export Events
                            </button>
                            <button 
                                onClick={fetchEvents}
                                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                            >
                                Refresh
                            </button>
                        </div>
                    </div>
                </div>

                {/* Search and Filters */}
                <div className="bg-gray-800 rounded-xl p-6 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search events..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                        <div>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                            >
                                <option value="all">All Status</option>
                                <option value="approved">Approved</option>
                                <option value="pending">Pending</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        </div>
                        <div>
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                            >
                                <option value="all">All Categories</option>
                                <option value="Music">Music</option>
                                <option value="Technology">Technology</option>
                                <option value="Arts">Arts</option>
                                <option value="Sports">Sports</option>
                                <option value="Food & Drink">Food & Drink</option>
                            </select>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-400">
                            <Filter className="w-5 h-5" />
                            <span className="text-sm">{filteredEvents.length} events found</span>
                        </div>
                    </div>
                </div>

                {/* Events Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {currentEvents.map((event) => (
                        <div key={event.eventId} className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden hover:border-gray-600 transition-colors">
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                                        {event.status}
                                    </span>
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(event.category)}`}>
                                        {event.category}
                                    </span>
                                </div>
                                
                                <h3 className="text-lg font-semibold text-white mb-2">{event.title}</h3>
                                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{event.description}</p>
                                
                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center text-gray-400 text-sm">
                                        <Users className="w-4 h-4 mr-2" />
                                        <span>{event.organizer}</span>
                                    </div>
                                    <div className="flex items-center text-gray-400 text-sm">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        <span>{new Date(event.startDate).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center text-gray-400 text-sm">
                                        <span className="w-4 h-4 mr-2">📍</span>
                                        <span className="truncate">{event.location}</span>
                                    </div>
                                </div>
                                
                                <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                                    <div className="text-green-400 font-semibold">
                                        ${event.price?.toFixed(2) || 'FREE'}
                                    </div>
                                    <div className="flex space-x-2">
                                        <button className="text-blue-400 hover:text-blue-300">
                                            <Eye className="w-4 h-4" />
                                        </button>
                                        <button className="text-yellow-400 hover:text-yellow-300">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        {event.status === 'PENDING' && (
                                            <>
                                                <button
                                                    onClick={() => handleStatusChange(event.eventId, 'APPROVED')}
                                                    className="text-green-400 hover:text-green-300"
                                                >
                                                    <CheckCircle className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(event.eventId, 'REJECTED')}
                                                    className="text-red-400 hover:text-red-300"
                                                >
                                                    <XCircle className="w-4 h-4" />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="bg-gray-800 rounded-xl p-4 flex items-center justify-between">
                        <div className="text-sm text-gray-400">
                            Showing {indexOfFirstEvent + 1} to {Math.min(indexOfLastEvent, filteredEvents.length)} of {filteredEvents.length} results
                        </div>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="px-3 py-1 rounded bg-gray-700 text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors"
                            >
                                Previous
                            </button>
                            <span className="px-3 py-1 text-gray-300">
                                Page {currentPage} of {totalPages}
                            </span>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className="px-3 py-1 rounded bg-gray-700 text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default EventsManagement;