import axios from 'axios';
import { Platform } from 'react-native';

// Use localhost for Android emulator (10.0.2.2) or iOS simulator (localhost)
// You might need to change this to your machine's IP address if testing on a physical device
const API_URL = Platform.select({
    android: 'http://10.0.2.2:8000/api',
    ios: 'http://localhost:8000/api',
    default: 'http://localhost:8000/api',
});

export const MEDIA_URL = API_URL ? API_URL.replace('/api', '/media') : 'http://localhost:8000/media';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
