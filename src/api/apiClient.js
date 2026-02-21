import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://zest-activation-backend-production.up.railway.app',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for adding JWT token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('zest_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for handling common errors
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Clear token and potentially redirect to login if unauthorized
            localStorage.removeItem('zest_token');
            localStorage.removeItem('zest_user');
            // window.location.href = '/login'; // Or handle via context/state
        }
        return Promise.reject(error);
    }
);

export default apiClient;
