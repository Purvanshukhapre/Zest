import React, { useState, useEffect } from 'react';
import { Users, Search, Filter, Eye, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import AdminNavbar from '../../components/AdminNavbar';

// Mock organizers data
const mockOrganizers = [
    {
        organizerId: 'org-001',
        name: 'Event Masters Inc',
        email: 'contact@eventmasters.com',
        phone: '+1234567890',
        company: 'Event Masters Inc',
        verified: true,
        eventsCount: 24,
        totalRevenue: 125000,
        rating: 4.8,
        isActive: true,
        createdAt: '2024-01-15T10:30:00Z',
        lastEvent: '2024-05-15T19:00:00Z'
    },
    {
        organizerId: 'org-002',
        name: 'Party Planet Events',
        email: 'info@partyplanet.com',
        phone: '+1987654321',
        company: 'Party Planet Events LLC',
        verified: true,
        eventsCount: 18,
        totalRevenue: 89000,
        rating: 4.6,
        isActive: true,
        createdAt: '2024-02-20T14:45:00Z',
        lastEvent: '2024-05-10T21:30:00Z'
    },
    {
        organizerId: 'org-003',
        name: 'Corporate Connect Pro',
        email: 'events@corpconnect.com',
        phone: '+1555123456',
        company: 'Corporate Connect Pro',
        verified: false,
        eventsCount: 7,
        totalRevenue: 32000,
        rating: 4.2,
        isActive: false,
        createdAt: '2024-03-10T09:15:00Z',
        lastEvent: '2024-04-28T14:00:00Z'
    },
    {
        organizerId: 'org-004',
        name: 'Music Festival Group',
        email: 'bookings@musicfest.com',
        phone: '+1777888999',
        company: 'Music Festival Group',
        verified: true,
        eventsCount: 31,
        totalRevenue: 210000,
        rating: 4.9,
        isActive: true,
        createdAt: '2024-03-25T16:20:00Z',
        lastEvent: '2024-05-18T20:00:00Z'
    },
    {
        organizerId: 'org-005',
        name: 'Art & Culture Collective',
        email: 'events@artcollective.org',
        phone: '+1333444555',
        company: 'Art & Culture Collective',
        verified: true,
        eventsCount: 12,
        totalRevenue: 45000,
        rating: 4.5,
        isActive: true,
        createdAt: '2024-04-05T11:30:00Z',
        lastEvent: '2024-05-05T18:00:00Z'
    },
    {
        organizerId: 'org-006',
        name: 'Sports Events Network',
        email: 'info@sportsevents.net',
        phone: '+1666777888',
        company: 'Sports Events Network',
        verified: false,
        eventsCount: 5,
        totalRevenue: 18000,
        rating: 3.8,
        isActive: true,
        createdAt: '2024-04-15T13:45:00Z',
        lastEvent: '2024-04-30T15:00:00Z'
    }
];

const OrganizersManagement = () => {
    const [organizers, setOrganizers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterVerification, setFilterVerification] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const organizersPerPage = 8;

    useEffect(() => {
        fetchOrganizers();
    }, []);

    const fetchOrganizers = async () => {
        setLoading(true);
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 800));
            
            setOrganizers(mockOrganizers);
            toast.success('Organizers loaded successfully');
        } catch (error) {
            console.error('Error fetching organizers:', error);
            toast.error('Failed to load organizers');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatus = async (organizerId) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            
            setOrganizers(prev => prev.map(org => 
                org.organizerId === organizerId 
                    ? { ...org, isActive: !org.isActive }
                    : org
            ));
            
            toast.success('Organizer status updated');
        } catch (error) {
            console.error('Error updating organizer status:', error);
            toast.error('Failed to update organizer status');
        }
    };

    const handleToggleVerification = async (organizerId) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            
            setOrganizers(prev => prev.map(org => 
                org.organizerId === organizerId 
                    ? { ...org, verified: !org.verified }
                    : org
            ));
            
            toast.success('Organizer verification updated');
        } catch (error) {
            console.error('Error updating verification status:', error);
            toast.error('Failed to update verification status');
        }
    };

    // Filter and search organizers
    const filteredOrganizers = organizers.filter(org => {
        const matchesSearch = org.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            org.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            org.company?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = filterStatus === 'all' || 
                            (filterStatus === 'active' && org.isActive) ||
                            (filterStatus === 'inactive' && !org.isActive);
        
        const matchesVerification = filterVerification === 'all' ||
                                  (filterVerification === 'verified' && org.verified) ||
                                  (filterVerification === 'unverified' && !org.verified);
        
        return matchesSearch && matchesStatus && matchesVerification;
    });

    // Pagination
    const indexOfLastOrg = currentPage * organizersPerPage;
    const indexOfFirstOrg = indexOfLastOrg - organizersPerPage;
    const currentOrganizers = filteredOrganizers.slice(indexOfFirstOrg, indexOfLastOrg);
    const totalPages = Math.ceil(filteredOrganizers.length / organizersPerPage);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900">
                <AdminNavbar />
                <div className="flex items-center justify-center h-64">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-400">Loading organizers...</p>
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
                            <h1 className="text-3xl font-bold text-white">Organizers Management</h1>
                            <p className="text-gray-400 mt-2">Manage and monitor event organizers</p>
                        </div>
                        <div className="flex space-x-3">
                            <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors">
                                Export Data
                            </button>
                            <button 
                                onClick={fetchOrganizers}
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
                                placeholder="Search organizers..."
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
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                        <div>
                            <select
                                value={filterVerification}
                                onChange={(e) => setFilterVerification(e.target.value)}
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                            >
                                <option value="all">All Verification</option>
                                <option value="verified">Verified</option>
                                <option value="unverified">Unverified</option>
                            </select>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-400">
                            <Filter className="w-5 h-5" />
                            <span className="text-sm">{filteredOrganizers.length} organizers found</span>
                        </div>
                    </div>
                </div>

                {/* Organizers Table */}
                <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-700">
                            <thead className="bg-gray-900">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Organizer</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Contact</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Events</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Revenue</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Rating</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Verification</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-gray-800 divide-y divide-gray-700">
                                {currentOrganizers.map((org) => (
                                    <tr key={org.organizerId} className="hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                                                    <span className="text-white font-bold text-sm">
                                                        {org.name?.charAt(0) || 'O'}
                                                    </span>
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-white">{org.name}</div>
                                                    <div className="text-sm text-gray-400">{org.company}</div>
                                                    <div className="text-xs text-gray-500">ID: {org.organizerId.slice(0, 8)}...</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-300">{org.email}</div>
                                            <div className="text-sm text-gray-400">{org.phone}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-white font-medium">{org.eventsCount}</div>
                                            <div className="text-xs text-gray-400">
                                                Last: {org.lastEvent ? new Date(org.lastEvent).toLocaleDateString() : 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-green-400 font-medium">
                                                ${org.totalRevenue?.toLocaleString() || '0'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="text-yellow-400 mr-1">★</div>
                                                <span className="text-sm text-white font-medium">{org.rating || 'N/A'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                org.isActive 
                                                    ? 'bg-green-500/20 text-green-400' 
                                                    : 'bg-red-500/20 text-red-400'
                                            }`}>
                                                {org.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                org.verified 
                                                    ? 'bg-blue-500/20 text-blue-400' 
                                                    : 'bg-orange-500/20 text-orange-400'
                                            }`}>
                                                {org.verified ? 'Verified' : 'Pending'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-2">
                                                <button className="text-blue-400 hover:text-blue-300">
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button className="text-yellow-400 hover:text-yellow-300">
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleToggleStatus(org.organizerId)}
                                                    className={`${
                                                        org.isActive
                                                            ? 'text-red-400 hover:text-red-300'
                                                            : 'text-green-400 hover:text-green-300'
                                                    }`}
                                                >
                                                    {org.isActive ? <XCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                                                </button>
                                                <button
                                                    onClick={() => handleToggleVerification(org.organizerId)}
                                                    className={`${
                                                        org.verified
                                                            ? 'text-orange-400 hover:text-orange-300'
                                                            : 'text-blue-400 hover:text-blue-300'
                                                    }`}
                                                >
                                                    {org.verified ? 'Unverify' : 'Verify'}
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
                                Showing {indexOfFirstOrg + 1} to {Math.min(indexOfLastOrg, filteredOrganizers.length)} of {filteredOrganizers.length} results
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
                                <p className="text-gray-400 text-sm font-medium">Total Organizers</p>
                                <p className="text-2xl font-bold text-white mt-1">{organizers.length}</p>
                            </div>
                            <div className="p-3 rounded-lg bg-blue-500/10">
                                <Users className="w-6 h-6 text-blue-500" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Verified</p>
                                <p className="text-2xl font-bold text-white mt-1">
                                    {organizers.filter(org => org.verified).length}
                                </p>
                            </div>
                            <div className="p-3 rounded-lg bg-green-500/10">
                                <CheckCircle className="w-6 h-6 text-green-500" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Active</p>
                                <p className="text-2xl font-bold text-white mt-1">
                                    {organizers.filter(org => org.isActive).length}
                                </p>
                            </div>
                            <div className="p-3 rounded-lg bg-purple-500/10">
                                <CheckCircle className="w-6 h-6 text-purple-500" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Avg. Rating</p>
                                <p className="text-2xl font-bold text-white mt-1">
                                    {(organizers.reduce((sum, org) => sum + (org.rating || 0), 0) / organizers.length || 0).toFixed(1)}
                                </p>
                            </div>
                            <div className="p-3 rounded-lg bg-yellow-500/10">
                                <span className="text-yellow-500 text-xl">★</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default OrganizersManagement;