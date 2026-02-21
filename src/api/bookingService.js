import apiClient from './apiClient';

export const bookingService = {
    bookEvent: async (userId, eventId, quantity) => {
        const response = await apiClient.post(`/api/bookings/${userId}/${eventId}?quantity=${quantity}`);
        return response.data;
    },

    getUserBookings: async (userId) => {
        const response = await apiClient.get(`/api/bookings/user/${userId}`);
        return response.data;
    },

    cancelBooking: async (bookingId, userId) => {
        const response = await apiClient.put(`/api/bookings/cancel/${bookingId}/${userId}`);
        return response.data;
    },

    getAllBookings: async () => {
        const response = await apiClient.get('/api/bookings/all');
        return response.data;
    },
};
