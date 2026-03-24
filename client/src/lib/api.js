// ─────────────────────────────────────────────────────────────────
//  API instance — NOT ACTIVE YET (no backend)
//  When backend is ready, uncomment the interceptor block.
//  Every component already imports this — zero changes needed later.
// ─────────────────────────────────────────────────────────────────
import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
})

// ── Uncomment this block when backend is live ─────────────────────
// api.interceptors.request.use(async (config) => {
//     try {
//         const token = await window.Clerk?.session?.getToken()
//         if (token) config.headers.Authorization = `Bearer ${token}`
//     } catch {}
//     return config
// })

export default api