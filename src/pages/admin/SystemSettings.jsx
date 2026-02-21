import React, { useState } from 'react';
import { Settings, Shield, Bell, Palette, Database, Key, Mail, Globe, Users, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import AdminNavbar from '../../components/AdminNavbar';

const SystemSettings = () => {
    const [settings, setSettings] = useState({
        siteName: 'Zest Events',
        siteDescription: 'Connecting party enthusiasts with the best events',
        maintenanceMode: false,
        emailNotifications: true,
        userRegistration: true,
        maxEventsPerOrganizer: 10,
        defaultEventApproval: false
    });

    const handleSettingChange = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const handleSave = () => {
        // Simulate API call
        setTimeout(() => {
            toast.success('Settings saved successfully');
        }, 500);
    };

    return (
        <div className="min-h-screen bg-gray-900">
            <AdminNavbar />
            
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-white">System Settings</h1>
                            <p className="text-gray-400 mt-2">Configure platform behavior and preferences</p>
                        </div>
                        <button
                            onClick={handleSave}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors"
                        >
                            Save Changes
                        </button>
                    </div>
                </div>

                {/* Settings Sections */}
                <div className="space-y-6">
                    {/* General Settings */}
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center mb-4">
                            <Globe className="w-5 h-5 text-purple-400 mr-3" />
                            <h2 className="text-xl font-semibold text-white">General Settings</h2>
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Site Name</label>
                                <input
                                    type="text"
                                    value={settings.siteName}
                                    onChange={(e) => handleSettingChange('siteName', e.target.value)}
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Site Description</label>
                                <textarea
                                    value={settings.siteDescription}
                                    onChange={(e) => handleSettingChange('siteDescription', e.target.value)}
                                    rows={3}
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* User Management */}
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center mb-4">
                            <Users className="w-5 h-5 text-blue-400 mr-3" />
                            <h2 className="text-xl font-semibold text-white">User Management</h2>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300">User Registration</label>
                                    <p className="text-xs text-gray-400 mt-1">Allow new user signups</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={settings.userRegistration}
                                        onChange={(e) => handleSettingChange('userRegistration', e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                </label>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Max Events Per Organizer</label>
                                <input
                                    type="number"
                                    value={settings.maxEventsPerOrganizer}
                                    onChange={(e) => handleSettingChange('maxEventsPerOrganizer', parseInt(e.target.value))}
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Event Settings */}
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center mb-4">
                            <Calendar className="w-5 h-5 text-green-400 mr-3" />
                            <h2 className="text-xl font-semibold text-white">Event Settings</h2>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300">Default Event Approval</label>
                                    <p className="text-xs text-gray-400 mt-1">Events require admin approval by default</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={settings.defaultEventApproval}
                                        onChange={(e) => handleSettingChange('defaultEventApproval', e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Notifications */}
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center mb-4">
                            <Bell className="w-5 h-5 text-yellow-400 mr-3" />
                            <h2 className="text-xl font-semibold text-white">Notifications</h2>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300">Email Notifications</label>
                                    <p className="text-xs text-gray-400 mt-1">Send email notifications for important events</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={settings.emailNotifications}
                                        onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* System Status */}
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <div className="flex items-center mb-4">
                            <Shield className="w-5 h-5 text-red-400 mr-3" />
                            <h2 className="text-xl font-semibold text-white">System Status</h2>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300">Maintenance Mode</label>
                                    <p className="text-xs text-gray-400 mt-1">Put site in maintenance mode</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={settings.maintenanceMode}
                                        onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                </label>
                            </div>
                            
                            <div className="bg-gray-900 rounded-lg p-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-400">System Status:</span>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        settings.maintenanceMode 
                                            ? 'bg-yellow-500/20 text-yellow-400' 
                                            : 'bg-green-500/20 text-green-400'
                                    }`}>
                                        {settings.maintenanceMode ? 'Maintenance' : 'Operational'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SystemSettings;