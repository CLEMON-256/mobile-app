import api from '../config/api';

export interface ServiceCategory {
    id: number;
    name: string;
    display_name: string;
    description: string;
    icon: string;
    tagline: string;
    order: number;
    services?: Service[];
    features?: Feature[];
}

export interface Service {
    id: number;
    name: string;
    description: string;
    image: string | null;
    features: Feature[];
}

export interface Feature {
    id: number;
    name: string;
    description: string;
    icon: string;
}

export interface CompanyInfo {
    company_name: string;
    phone: string;
    email: string;
    address: string;
    website: string;
    about_text: string;
}

export interface Testimonial {
    id: number;
    client_name: string;
    company: string;
    designation: string;
    content: string;
    image: string | null;
    rating: number;
}

export const ApiService = {
    // Services
    getCategories: async () => {
        const response = await api.get<any>('/services/categories/');
        // Handle both direct list and paginated result
        return Array.isArray(response.data) ? response.data : (response.data.results || []);
    },

    getCategoryByName: async (name: string) => {
        const response = await api.get<ServiceCategory>(`/services/categories/by-name/${name}/`);
        return response.data;
    },

    getServices: async () => {
        const response = await api.get<any>('/services/');
        return Array.isArray(response.data) ? response.data : (response.data.results || []);
    },

    // Portfolio
    getProjects: async () => {
        const response = await api.get<any>('/portfolio/');
        return Array.isArray(response.data) ? response.data : (response.data.results || []);
    },

    getFeaturedProjects: async () => {
        const response = await api.get<any>('/portfolio/featured/');
        return Array.isArray(response.data) ? response.data : (response.data.results || []);
    },

    // Contact
    companyInfo: async () => {
        const response = await api.get<CompanyInfo>('/contact/company-info/current/');
        return response.data;
    },

    sendMessage: async (data: { name: string; email: string; phone: string; message: string; subject?: string }) => {
        const response = await api.post('/contact/messages/', data);
        return response.data;
    },

    getTestimonials: async () => {
        const response = await api.get<any>('/testimonials/');
        return Array.isArray(response.data) ? response.data : (response.data.results || []);
    },
};
