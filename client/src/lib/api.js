import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use(async (config) => {
    try {
        const token = await window.Clerk?.session?.getToken()
        if (token) config.headers.Authorization = `Bearer ${token}`
    } catch {
        // ignore error if Clerk is not initialized yet
    }
    return config
})

export default api