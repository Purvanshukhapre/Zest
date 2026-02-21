import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    Calendar,
    Ticket,
    ShieldCheck,
    CheckCircle,
    XCircle,
    BarChart3,
    RefreshCcw,
    AlertTriangle,
    UserCheck,
    TrendingUp,
    DollarSign
} from 'lucide-react';
import toast from 'react-hot-toast';
import AdminNavbar from '../components/AdminNavbar';

// Mock data for admin dashboard
const mockStats = {
    totalUsers: 1247,
    totalOrganizers: 89,
    totalEvents: 156,
    totalBookings: 2843,
    revenue: 45670,
    pendingEvents: 12
};

const mockPendingEvents = [
    {
        id: 'event-001',
        title: 'Summer Music Festival 2024',
        organizerId: 'org-123',
        status: 'PENDING'
    },
    {
        id: 'event-002',
        title: 'Tech Conference 2024',
        organizerId: 'org-456',
        status: 'PENDING'
    },
    {
        id: 'event-003',
        title: 'Art Exhibition Opening',
        organizerId: 'org-789',
        status: 'PENDING'
    }
];

const mockUsers = [
    {
        userId: 'user-001',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'USER',
        isActive: true,
        createdAt: '2024-01-15T10:30:00Z'
    },
    {
        userId: 'user-002',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'ORGANIZER',
        isActive: true,
        createdAt: '2024-02-20T14:45:00Z'
    },
    {
        userId: 'user-003',
        name: 'Mike Johnson',
        email: 'mike@example.com',
        role: 'USER',
        isActive: false,
        createdAt: '2024-03-10T09:15:00Z'
    },
    {
        userId: 'user-004',
        name: 'Sarah Wilson',
        email: 'sarah@example.com',
        role: 'ORGANIZER',
        isActive: true,
        createdAt: '2024-03-25T16:20:00Z'
    }
];

const StatCard = ({ title, value, icon, color, change }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all"
    >
        <div className="flex items-center justify-between">
            <div>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">{title}</p>
                <p className="text-3xl font-bold text-white mt-2">{value}</p>
                {change && (
                    <div className="flex items-center mt-2">
                        <TrendingUp className={`w-4 h-4 mr-1 ${change > 0 ? 'text-green-500' : 'text-red-500'}`} />
                        <span className={`text-sm font-medium ${change > 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {change > 0 ? '+' : ''}{change}%
                        </span>
                        <span className="text-gray-500 text-sm ml-1">from last month</span>
                    </div>
                )}
            </div>
            <div className={`p-3 rounded-lg bg-${color}-500/10`}>
                {React.createElement(icon, { className: `w-8 h-8 text-${color}-500` })}
            </div>
        </div>
    </motion.div>
);

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalOrganizers: 0,
        totalEvents: 0,
        totalBookings: 0,
        revenue: 0,
        pendingEvents: 0
    });
    const [pendingEvents, setPendingEvents] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 800));
            
            // Use mock data
            setStats(mockStats);
            setPendingEvents(mockPendingEvents);
            setUsers(mockUsers);
            
            toast.success('Dashboard data loaded successfully');
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            toast.error('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    const handleApproveEvent = async (eventId) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            
            setPendingEvents(prev => prev.filter(event => event.id !== eventId));
            setStats(prev => ({
                ...prev,
                pendingEvents: prev.pendingEvents - 1,
                totalEvents: prev.totalEvents + 1
            }));
            
            toast.success('Event approved successfully');
        } catch (error) {
            console.error('Error approving event:', error);
            toast.error('Failed to approve event');
        }
    };

    const handleRejectEvent = async (eventId) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            
            setPendingEvents(prev => prev.filter(event => event.id !== eventId));
            setStats(prev => ({
                ...prev,
                pendingEvents: prev.pendingEvents - 1
            }));
            
            toast.success('Event rejected');
        } catch (error) {
            console.error('Error rejecting event:', error);
            toast.error('Failed to reject event');
        }
    };

    const handleToggleBlockUser = async (userId) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            
            setUsers(prev => prev.map(user => 
                user.userId === userId 
                    ? { ...user, isActive: !user.isActive }
                    : user
            ));
            
            toast.success('User status updated');
        } catch (error) {
            console.error('Error updating user status:', error);
            toast.error('Failed to update user status');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900">
                <AdminNavbar />
                <div className="flex items-center justify-center h-64">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-400">Loading dashboard...</p>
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
                    <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
                    <p className="text-gray-400 mt-2">Monitor and manage your platform analytics</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard 
                        title="Total Users" 
                        value={stats.totalUsers} 
                        icon={Users} 
                        color="cyan" 
                        change={12.5}
                    />
                    <StatCard 
                        title="Active Organizers" 
                        value={stats.totalOrganizers} 
                        icon={UserCheck} 
                        color="teal" 
                        change={8.2}
                    />
                    <StatCard 
                        title="Active Events" 
                        value={stats.totalEvents} 
                        icon={Calendar} 
                        color="cyan" 
                        change={-2.1}
                    />
                    <StatCard 
                        title="Total Revenue" 
                        value={`$${stats.revenue.toLocaleString()}`} 
                        icon={DollarSign} 
                        color="amber" 
                        change={15.7}
                    />
                </div>

                {/* Additional Stats */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <StatCard 
                        title="Pending Events" 
                        value={stats.pendingEvents} 
                        icon={AlertTriangle} 
                        color="orange" 
                    />
                    <StatCard 
                        title="Total Bookings" 
                        value={stats.totalBookings} 
                        icon={Ticket} 
                        color="rose" 
                        change={5.3}
                    />
                    <StatCard 
                        title="Platform Health" 
                        value="98.7%" 
                        icon={ShieldCheck} 
                        color="emerald" 
                    />
                </div>

                {/* Tabs */}
                <div className="bg-gray-800 rounded-xl border border-gray-700 mb-6">
                    <div className="border-b border-gray-700">
                        <nav className="flex space-x-8 px-6">
                            {['overview', 'events', 'users'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                                        activeTab === tab
                                            ? 'border-purple-500 text-purple-400'
                                            : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-600'
                                    }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="p-6">
                        {activeTab === 'overview' && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="bg-gray-900 rounded-lg p-6">
                                    <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                            <div>
                                                <p className="text-white text-sm">New user registered</p>
                                                <p className="text-gray-400 text-xs">2 minutes ago</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                            <div>
                                                <p className="text-white text-sm">Event submitted for approval</p>
                                                <p className="text-gray-400 text-xs">15 minutes ago</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                            <div>
                                                <p className="text-white text-sm">Booking completed</p>
                                                <p className="text-gray-400 text-xs">1 hour ago</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="bg-gray-900 rounded-lg p-6">
                                    <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                                    <div className="space-y-3">
                                        <button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-2 px-4 rounded-lg transition-colors">
                                            View All Pending Events
                                        </button>
                                        <button className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors">
                                            Generate Reports
                                        </button>
                                        <button className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors">
                                            System Settings
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'events' && (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-lg font-semibold text-white">Pending Event Approvals</h3>
                                    <button
                                        onClick={fetchData}
                                        className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                                    >
                                        <RefreshCcw className="w-4 h-4" />
                                        <span>Refresh</span>
                                    </button>
                                </div>
                                
                                {pendingEvents.length > 0 ? (
                                    <div className="space-y-4">
                                        {pendingEvents.map((event) => (
                                            <div key={event.id} className="bg-gray-900 rounded-lg p-6 border border-gray-700">
                                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                    <div className="flex-1">
                                                        <h4 className="text-lg font-semibold text-white">{event.title}</h4>
                                                        <p className="text-gray-400 text-sm mt-1">Organizer: {event.organizerId}</p>
                                                        <p className="text-gray-500 text-xs mt-1">ID: {event.id.slice(0, 8)}...</p>
                                                    </div>
                                                    <div className="flex space-x-3">
                                                        <button
                                                            onClick={() => handleApproveEvent(event.id)}
                                                            className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                                                        >
                                                            <CheckCircle className="w-4 h-4" />
                                                            <span>Approve</span>
                                                        </button>
                                                        <button
                                                            onClick={() => handleRejectEvent(event.id)}
                                                            className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                                                        >
                                                            <XCircle className="w-4 h-4" />
                                                            <span>Reject</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12 bg-gray-900 rounded-lg border border-gray-700">
                                        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                                        <h3 className="text-lg font-semibold text-white mb-2">No Pending Events</h3>
                                        <p className="text-gray-400">All events are currently approved and active.</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-lg font-semibold text-white">User Management</h3>
                                    <div className="flex space-x-3">
                                        <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors">
                                            Export Users
                                        </button>
                                        <button
                                            onClick={fetchData}
                                            className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                                        >
                                            <RefreshCcw className="w-4 h-4" />
                                            <span>Refresh</span>
                                        </button>
                                    </div>
                                </div>
                                
                                <div className="overflow-x-auto">
                                    <table className="min-w-full">
                                        <thead>
                                            <tr className="border-b border-gray-700">
                                                <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm uppercase tracking-wider">User</th>
                                                <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm uppercase tracking-wider">Email</th>
                                                <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm uppercase tracking-wider">Role</th>
                                                <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm uppercase tracking-wider">Status</th>
                                                <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm uppercase tracking-wider">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-800">
                                            {users.map((user) => (
                                                <tr key={user.userId} className="hover:bg-gray-800/50 transition-colors">
                                                    <td className="py-4 px-4">
                                                        <div className="flex items-center">
                                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center mr-3">
                                                                <span className="text-white font-bold text-sm">
                                                                    {user.name?.charAt(0) || 'U'}
                                                                </span>
                                                            </div>
                                                            <div>
                                                                <p className="text-white font-medium">{user.name || 'Unnamed User'}</p>
                                                                <p className="text-gray-400 text-sm">ID: {user.userId.slice(0, 8)}...</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <p className="text-gray-300">{user.email || 'No email'}</p>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-medium uppercase">
                                                            {user.role || 'USER'}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase ${
                                                            user.isActive !== false 
                                                                ? 'bg-green-500/20 text-green-400' 
                                                                : 'bg-red-500/20 text-red-400'
                                                        }`}>
                                                            {user.isActive !== false ? 'Active' : 'Blocked'}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <button
                                                            onClick={() => handleToggleBlockUser(user.userId)}
                                                            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                                                                user.isActive !== false
                                                                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                                                                    : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                                                            }`}
                                                        >
                                                            {user.isActive !== false ? 'Block' : 'Unblock'}
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;