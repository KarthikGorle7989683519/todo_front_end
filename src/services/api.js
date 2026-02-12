import axios from 'axios';

// Use relative URL with proxy
const API_BASE_URL = '/api/todos';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },
    timeout: 10000,
    withCredentials: false // Set to false for development
});

// Request interceptor for logging
api.interceptors.request.use(request => {
    console.log('🚀 Request:', {
        method: request.method,
        url: `${request.baseURL}${request.url}`,
        data: request.data,
        headers: request.headers
    });
    return request;
});

// Response interceptor for logging and error handling
api.interceptors.response.use(
    response => {
        console.log('✅ Response:', {
            status: response.status,
            url: response.config.url,
            data: response.data
        });
        return response;
    },
    error => {
        if (error.code === 'ERR_NETWORK') {
            console.error('❌ Network Error - Make sure backend is running on port 8080');
        } else if (error.response?.status === 403) {
            console.error('❌ 403 Forbidden - CORS or CSRF issue');
        } else if (error.response?.status === 404) {
            console.error('❌ 404 Not Found - Check API endpoint URL');
        }
        
        console.error('❌ API Error Details:', {
            message: error.message,
            url: error.config?.url,
            method: error.config?.method,
            status: error.response?.status,
            statusText: error.response?.statusText,
            data: error.response?.data
        });
        return Promise.reject(error);
    }
);

export const todoService = {
    getAllTodos: (completed) => {
        const params = completed !== undefined ? { completed } : {};
        return api.get('/', { params });
    },

    searchTodos: (keyword) => {
        return api.get('/search', { params: { keyword } });
    },

    getTodoById: (id) => {
        return api.get(`/${id}`);
    },

    createTodo: (todo) => {
        console.log('📝 Creating todo:', todo);
        return api.post('/', todo);
    },

    updateTodo: (id, todo) => {
        console.log('📝 Updating todo:', id, todo);
        return api.put(`/${id}`, todo);
    },

    deleteTodo: (id) => {
        console.log('🗑️ Deleting todo:', id);
        return api.delete(`/${id}`);
    }
};