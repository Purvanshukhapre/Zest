import apiClient from './apiClient';

export const eventService = {
    getAllEvents: async () => {
        const response = await apiClient.get('/api/events');
        return response.data;
    },

    getOrganizerEvents: async (organizerId) => {
        const response = await apiClient.get(`/api/events/organizer/${organizerId}`);
        return response.data;
    },

    createEvent: async (organizerId, eventData) => {
        const response = await apiClient.post(`/api/events/${organizerId}`, eventData);
        return response.data;
    },

    uploadImage: async (eventId, file) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await apiClient.post(`/api/events/${eventId}/image`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    deleteEvent: async (eventId) => {
        await apiClient.delete(`/api/events/${eventId}`);
    },
};
