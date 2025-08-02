// src/hooks/useApi.js

import { useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

const useApi = () => {
    const { authTokens, logout } = useContext(AuthContext);

    const callApi = async (endpoint, options = {}) => {
        const url = `${API_URL}/${endpoint}`;

        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
                // Tambahkan token ke header Authorization
                'Authorization': `Bearer ${authTokens?.access}`
            },
            ...options,
        };

        try {
            const response = await fetch(url, defaultOptions);

            // Jika token tidak valid/kadaluarsa, logout pengguna
            if (response.status === 401) {
                logout();
                return Promise.reject(new Error("Unauthorized"));
            }

            // Cek jika response tidak memiliki body (misal untuk request DELETE)
            if (response.status === 204) {
                return null;
            }

            const data = await response.json();

            if (!response.ok) {
                // Lemparkan error agar bisa ditangkap di komponen
                throw data;
            }

            return data;

        } catch (error) {
            console.error("API call error:", error);
            throw error;
        }
    };

    return callApi;
};

export default useApi;