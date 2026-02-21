import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, Calendar, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';
import AdminNavbar from '../../components/AdminNavbar';

const AnalyticsDashboard = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading
        const timer = setTimeout(() => {
            setLoading(false);
            toast.success('Analytics data loaded');
        }, 1000);
        
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900">
                <AdminNavbar />
                <div className="flex items-center justify-center h-64">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-400">Loading analytics...</p>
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
                    <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
                    <p className="text-gray-400 mt-2">Platform performance and business insights</p>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Total Revenue</p>
                                <p className="text-2xl font-bold text-white mt-1">$124,567</p>
                                <p className="text-green-400 text-sm mt-1">↑ 12.5% from last month</p>
                            </div>
                            <div className="p-3 rounded-lg bg-green-500/10">
                                <DollarSign className="w-6 h-6 text-green-500" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Active Users</p>
                                <p className="text-2xl font-bold text-white mt-1">2,847</p>
                                <p className="text-green-400 text-sm mt-1">↑ 8.2% from last month</p>
                            </div>
                            <div className="p-3 rounded-lg bg-blue-500/10">
                                <Users className="w-6 h-6 text-blue-500" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Events This Month</p>
                                <p className="text-2xl font-bold text-white mt-1">156</p>
                                <p className="text-red-400 text-sm mt-1">↓ 2.1% from last month</p>
                            </div>
                            <div className="p-3 rounded-lg bg-purple-500/10">
                                <Calendar className="w-6 h-6 text-purple-500" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">Conversion Rate</p>
                                <p className="text-2xl font-bold text-white mt-1">24.8%</p>
                                <p className="text-green-400 text-sm mt-1">↑ 3.7% from last month</p>
                            </div>
                            <div className="p-3 rounded-lg bg-yellow-500/10">
                                <TrendingUp className="w-6 h-6 text-yellow-500" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <h3 className="text-lg font-semibold text-white mb-4">Revenue Trend</h3>
                        <div className="h-64 flex items-center justify-center bg-gray-900 rounded-lg">
                            <div className="text-center">
                                <BarChart3 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                                <p className="text-gray-400">Revenue chart visualization</p>
                                <p className="text-sm text-gray-500 mt-2">Coming soon with real data integration</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <h3 className="text-lg font-semibold text-white mb-4">User Growth</h3>
                        <div className="h-64 flex items-center justify-center bg-gray-900 rounded-lg">
                            <div className="text-center">
                                <Users className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                                <p className="text-gray-400">User growth chart</p>
                                <p className="text-sm text-gray-500 mt-2">Coming soon with real data integration</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                    <h3 className="text-lg font-semibold text-white mb-4">Recent Analytics Activity</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                                <div>
                                    <p className="text-white">New user registration spike</p>
                                    <p className="text-gray-400 text-sm">2 hours ago</p>
                                </div>
                            </div>
                            <span className="text-green-400 text-sm">+142 users</span>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                                <div>
                                    <p className="text-white">Peak booking time identified</p>
                                    <p className="text-gray-400 text-sm">5 hours ago</p>
                                </div>
                            </div>
                            <span className="text-blue-400 text-sm">7-9 PM most popular</span>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                                <div>
                                    <p className="text-white">Event category performance</p>
                                    <p className="text-gray-400 text-sm">1 day ago</p>
                                </div>
                            </div>
                            <span className="text-purple-400 text-sm">Music events leading</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AnalyticsDashboard;