import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

export const useApi = () => ({
    validateToken: async (token: string) => {
        const response = await api.get('/api/v1/users/byuser', {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        return response.data;
    },
    login: async (email: string, password: string) => {
        let response = await api.post('/api/v1/users/login', { email, password });
        return response.data;
    },
    logout: async (token: string) => {
        await api.post(
            '/api/v1/users/logout',
            {}, // corpo vazio
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        
    }
});