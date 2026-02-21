import React, { useState, useEffect } from 'react';
import { Users, Search, Filter, Eye, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import AdminNavbar from '../../components/AdminNavbar';

// Mock users data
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
    },
    {
        userId: 'user-005',
        name: 'Robert Brown',
        email: 'robert@example.com',
        role: 'USER',
        isActive: true,
        createdAt: '2024-04-01T11:20:00Z'
    },
    {
        userId: 'user-006',
        name: 'Emily Davis',
        email: 'emily@example.com',
        role: 'ORGANIZER',
        isActive: false,
        createdAt: '2024-04-10T13:45:00Z'
    },
    {
        userId: 'user-007',
        name: 'David Miller',
        email: 'david@example.com',
        role: 'USER',
        isActive: true,
        createdAt: '2024-04-15T08:30:00Z'
    },
    {
        userId: 'user-008',
        name: 'Lisa Anderson',
        email: 'lisa@example.com',
        role: 'ADMIN',
        isActive: true,
        createdAt: '2024-04-20T15:15:00Z'
    }
];

const UsersManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 10;

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 800));
            
            setUsers(mockUsers);
            toast.success('Users loaded successfully');
        } catch (error) {
            console.error('Error fetching users:', error);
            toast.error('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleBlock = async (userId) => {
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

    // Filter and search users
    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            user.email?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = filterRole === 'all' || user.role === filterRole;
        return matchesSearch && matchesRole;
    });

    // Pagination
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900">
                <AdminNavbar />
                <div className="flex items-center justify-center h-64">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-400">Loading users...</p>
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
                            <h1 className="text-3xl font-bold text-white">Users Management</h1>
                            <p className="text-gray-400 mt-2">Manage and monitor all platform users</p>
                        </div>
                        <div className="flex space-x-3">
                            <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors">
                                Export Users
                            </button>
                            <button 
                                onClick={fetchUsers}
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
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                        <div>
                            <select
                                value={filterRole}
                                onChange={(e) => setFilterRole(e.target.value)}
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                            >
                                <option value="all">All Roles</option>
                                <option value="USER">Users</option>
                                <option value="ORGANIZER">Organizers</option>
                                <option value="ADMIN">Admins</option>
                            </select>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-400">
                            <Filter className="w-5 h-5" />
                            <span className="text-sm">{filteredUsers.length} users found</span>
                        </div>
                    </div>
                </div>

                {/* Users Table */}
                <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-700">
                            <thead className="bg-gray-900">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Role</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Join Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-gray-800 divide-y divide-gray-700">
                                {currentUsers.map((user) => (
                                    <tr key={user.userId} className="hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                                                    <span className="text-white font-bold text-sm">
                                                        {user.name?.charAt(0) || 'U'}
                                                    </span>
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-white">{user.name || 'Unnamed User'}</div>
                                                    <div className="text-sm text-gray-400">ID: {user.userId.slice(0, 8)}...</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {user.email || 'No email'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                user.role === 'ADMIN' ? 'bg-cyan-500/20 text-cyan-400' :
                                                user.role === 'ORGANIZER' ? 'bg-teal-500/20 text-teal-400' :
                                                'bg-gray-500/20 text-gray-400'
                                            }`}>
                                                {user.role || 'USER'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                user.isActive !== false 
                                                    ? 'bg-green-500/20 text-green-400' 
                                                    : 'bg-red-500/20 text-red-400'
                                            }`}>
                                                {user.isActive !== false ? 'Active' : 'Blocked'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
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
                                                    onClick={() => handleToggleBlock(user.userId)}
                                                    className={`${
                                                        user.isActive !== false
                                                            ? 'text-red-400 hover:text-red-300'
                                                            : 'text-green-400 hover:text-green-300'
                                                    }`}
                                                >
                                                    <Trash2 className="w-4 h-4" />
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
                                Showing {indexOfFirstUser + 1} to {Math.min(indexOfLastUser, filteredUsers.length)} of {filteredUsers.length} results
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
            </main>
        </div>
    );
};

export default UsersManagement;