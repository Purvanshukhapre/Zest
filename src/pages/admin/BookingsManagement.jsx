import React, { useState, useEffect } from 'react';
import { Ticket, Search, Filter, Eye, Calendar, DollarSign, User } from 'lucide-react';
import toast from 'react-hot-toast';
import AdminNavbar from '../../components/AdminNavbar';

// Mock bookings data
const mockBookings = [
    {
        bookingId: 'booking-001',
        eventId: 'event-001',
        eventName: 'Summer Music Festival 2024',
        userId: 'user-001',
        userName: 'John Doe',
        userEmail: 'john@example.com',
        tickets: 2,
        totalPrice: 179.98,
        status: 'CONFIRMED',
        bookingDate: '2024-05-25T14:30:00Z',
        eventDate: '2024-06-15T18:00:00Z'
    },
    {
        bookingId: 'booking-002',
        eventId: 'event-002',
        eventName: 'Tech Conference 2024',
        userId: 'user-003',
        userName: 'Mike Johnson',
        userEmail: 'mike@example.com',
        tickets: 1,
        totalPrice: 299.99,
        status: 'PENDING',
        bookingDate: '2024-05-24T09:15:00Z',
        eventDate: '2024-07-10T09:00:00Z'
    },
    {
        bookingId: 'booking-003',
        eventId: 'event-004',
        eventName: 'Sports Championship Finals',
        userId: 'user-002',
        userName: 'Jane Smith',
        userEmail: 'jane@example.com',
        tickets: 4,
        totalPrice: 300.00,
        status: 'CONFIRMED',
        bookingDate: '2024-05-23T16:45:00Z',
        eventDate: '2024-06-22T20:00:00Z'
    },
    {
        bookingId: 'booking-004',
        eventId: 'event-001',
        eventName: 'Summer Music Festival 2024',
        userId: 'user-005',
        userName: 'Robert Brown',
        userEmail: 'robert@example.com',
        tickets: 3,
        totalPrice: 269.97,
        status: 'CANCELLED',
        bookingDate: '2024-05-22T11:20:00Z',
        eventDate: '2024-06-15T18:00:00Z'
    },
    {
        bookingId: 'booking-005',
        eventId: 'event-005',
        eventName: 'Food & Wine Festival',
        userId: 'user-004',
        userName: 'Sarah Wilson',
        userEmail: 'sarah@example.com',
        tickets: 2,
        totalPrice: 250.00,
        status: 'CONFIRMED',
        bookingDate: '2024-05-21T13:30:00Z',
        eventDate: '2024-07-05T12:00:00Z'
    }
];

const BookingsManagement = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const bookingsPerPage = 8;

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 800));
            
            setBookings(mockBookings);
            toast.success('Bookings loaded successfully');
        } catch (error) {
            console.error('Error fetching bookings:', error);
            toast.error('Failed to load bookings');
        } finally {
            setLoading(false);
        }
    };

    // Filter and search bookings
    const filteredBookings = bookings.filter(booking => {
        const matchesSearch = booking.eventName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            booking.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            booking.userEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            booking.bookingId?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = filterStatus === 'all' || booking.status === filterStatus.toUpperCase();
        
        return matchesSearch && matchesStatus;
    });

    // Pagination
    const indexOfLastBooking = currentPage * bookingsPerPage;
    const indexOfFirstBooking = indexOfLastBooking - bookingsPerPage;
    const currentBookings = filteredBookings.slice(indexOfFirstBooking, indexOfLastBooking);
    const totalPages = Math.ceil(filteredBookings.length / bookingsPerPage);

    const getStatusColor = (status) => {
        switch (status) {
            case 'CONFIRMED': return 'bg-green-500/20 text-green-400';
            case 'PENDING': return 'bg-yellow-500/20 text-yellow-400';
            case 'CANCELLED': return 'bg-red-500/20 text-red-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900">
                <AdminNavbar />
                <div className="flex items-center justify-center h-64">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-400">Loading bookings...</p>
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
                            <h1 className="text-3xl font-bold text-white">Bookings Management</h1>
                            <p className="text-gray-400 mt-2">Manage and monitor all event bookings</p>
                        </div>
                        <div className="flex space-x-3">
                            <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors">
                                Export Bookings
                            </button>
                            <button 
                                onClick={fetchBookings}
                                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                            >
                                Refresh
                            </button>
                        </div>
                    </div>
                </div>

                {/* Search and Filters */}
                <div className="bg-gray-800 rounded-xl p-6 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search bookings..."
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
                                <option value="confirmed">Confirmed</option>
                                <option value="pending">Pending</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-400">
                            <Filter className="w-5 h-5" />
                            <span className="text-sm">{filteredBookings.length} bookings found</span>
                        </div>
                    </div>
                </div>

                {/* Bookings Table */}
                <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-700">
                            <thead className="bg-gray-900">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Booking</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Event</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Tickets</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Dates</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-gray-800 divide-y divide-gray-700">
                                {currentBookings.map((booking) => (
                                    <tr key={booking.bookingId} className="hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div>
                                                <div className="text-sm font-medium text-white">#{booking.bookingId.slice(0, 8)}</div>
                                                <div className="text-xs text-gray-400">ID: {booking.bookingId}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <div className="text-sm font-medium text-white">{booking.eventName}</div>
                                                <div className="text-xs text-gray-400">Event ID: {booking.eventId.slice(0, 8)}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <div className="text-sm font-medium text-white">{booking.userName}</div>
                                                <div className="text-xs text-gray-400">{booking.userEmail}</div>
                                                <div className="text-xs text-gray-500">User ID: {booking.userId.slice(0, 8)}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <Ticket className="w-4 h-4 text-blue-400 mr-2" />
                                                <span className="text-sm text-white">{booking.tickets}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <DollarSign className="w-4 h-4 text-green-400 mr-1" />
                                                <span className="text-sm font-medium text-green-400">${booking.totalPrice?.toFixed(2)}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(booking.status)}`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-300">
                                                <div className="flex items-center mb-1">
                                                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                                                    <span>Booked: {new Date(booking.bookingDate).toLocaleDateString()}</span>
                                                </div>
                                                <div className="flex items-center text-xs text-gray-400">
                                                    <span className="w-4 h-4 mr-2">📅</span>
                                                    <span>Event: {new Date(booking.eventDate).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-2">
                                                <button className="text-blue-400 hover:text-blue-300">
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="bg-gray-900 px-6 py-3 flex items-center justify-between border-t border-gray-700">
                            <div className="text-sm text-gray-400">
                                Showing {indexOfFirstBooking + 1} to {Math.min(indexOfLastBooking, filteredBookings.length)} of {filteredBookings.length} results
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
                </div>

                {/* Statistics Cards */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Total Bookings</p>
                                <p className="text-2xl font-bold text-white mt-1">{bookings.length}</p>
                            </div>
                            <div className="p-3 rounded-lg bg-blue-500/10">
                                <Ticket className="w-6 h-6 text-blue-500" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Confirmed</p>
                                <p className="text-2xl font-bold text-white mt-1">
                                    {bookings.filter(b => b.status === 'CONFIRMED').length}
                                </p>
                            </div>
                            <div className="p-3 rounded-lg bg-green-500/10">
                                <span className="text-green-500 text-xl">✓</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Total Revenue</p>
                                <p className="text-2xl font-bold text-white mt-1">
                                    ${bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0).toFixed(2)}
                                </p>
                            </div>
                            <div className="p-3 rounded-lg bg-purple-500/10">
                                <DollarSign className="w-6 h-6 text-purple-500" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Avg. Booking</p>
                                <p className="text-2xl font-bold text-white mt-1">
                                    ${bookings.length > 0 ? (bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0) / bookings.length).toFixed(2) : '0.00'}
                                </p>
                            </div>
                            <div className="p-3 rounded-lg bg-yellow-500/10">
                                <User className="w-6 h-6 text-yellow-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default BookingsManagement;