import axios from 'axios';
import { auth } from '../config/firebase-config';

const apiClient = axios.create({
    baseURL: process.env.REACT_APP_API_BASE_URL,
});

let getTurnstileToken = () => null;

export const setTurnstileTokenGetter = (fn) => {
    getTurnstileToken = fn;
};

apiClient.interceptors.request.use(async (config) => {
    const user = auth.currentUser;

    if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.method !== 'get') {
        const cfToken = getTurnstileToken();
        config.headers["CF-Turnstile-Token"] = cfToken;
    }

    return config;
});

export default apiClient;