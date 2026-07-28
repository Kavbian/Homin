const API_URL = import.meta.env.VITE_API_URL;

const makeRequest = async (endpoint, options = {}) => {
    const token = localStorage.getItem('token');

    const headers = {
        ...options.headers,
    };

    if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
    }

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
    }

    return data;
};

export const login = async (username, password) => {
    return await makeRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
            username, password
        })
    })
}

export const register = async (username, email, password) => {
    return await makeRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
            username, email, password
        })
    })
}

export const getRooms = async () => {
    return await makeRequest('/room')
}

export const createRoom = async (name) => {
    return await makeRequest('/room', {
        method: 'POST',
        body: JSON.stringify({
            name
        })
    })
}

export const getRoomDetail = async (roomId) => {
    return await makeRequest(`/room/${roomId}`)
}

export const getMessagesByQuestion = async (questionId) => {
    return await makeRequest(`/message/${questionId}`)
}

export const startGame = async (roomId) => {
    return await makeRequest(`/room/${roomId}/start`, {
        method: 'POST'
    })
}

export const uploadAvatar = async (formData) => {
    return await makeRequest('/user/upload-avatar', {
        method: 'POST',
        body: formData
    })
}

export const getAllUsers = async () => {
    return await makeRequest('/user')
}

export const createUser = async (userData) => {
    return await makeRequest('/user', {
        method: 'POST',
        body: JSON.stringify(userData)
    })
}

export const updateUser = async (userId, userData) => {
    return await makeRequest(`/user/${userId}`, {
        method: 'PUT',
        body: JSON.stringify(userData)
    })
}

export const deleteUser = async (userId) => {
    return await makeRequest(`/user/${userId}`, {
        method: 'DELETE'
    })
}