import apiClient from './apiClient';

export const adminService = {
    getUsers: async () => {
        const response = await apiClient.get('/api/admin/users');
        return response.data;
    },

    getOrganizers: async () => {
        const response = await apiClient.get('/api/admin/organizers');
        return response.data;
    },

    getDashboardStats: async () => {
        const response = await apiClient.get('/api/admin/dashboard');
        return response.data;
    },

    approveEvent: async (eventId) => {
        const response = await apiClient.put(`/api/admin/events/${eventId}/approve`);
        return response.data;
    },

    rejectEvent: async (eventId) => {
        const response = await apiClient.put(`/api/admin/events/${eventId}/reject`);
        return response.data;
    },

    toggleBlockUser: async (userId) => {
        const response = await apiClient.put(`/api/admin/users/${userId}/block`);
        return response.data;
    },

    getPendingEvents: async () => {
        // Note: The API doesn't have a direct "pending" endpoint, 
        // but the /api/admin/events returns all active events.
        // We can filter for status === 'PENDING' on the frontend
        // after fetching all events or specific lists if available.
        const response = await apiClient.get('/api/admin/events');
        return response.data.filter(event => event.status === 'PENDING');
    }
};
