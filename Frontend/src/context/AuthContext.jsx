// src/context/AuthContext.jsx

import React, { createContext, useState, useEffect, useContext } from "react";
// Hapus semua baris 'import jwtDecode' dari sini
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

export const AuthContext = createContext();

// Fungsi helper untuk decode token secara dinamis
const decodeToken = async (token) => {
    if (!token) return null;
    try {
        // Impor dinamis: memanggil library hanya saat dibutuhkan
        const { jwtDecode } = await import("jwt-decode");
        return jwtDecode(token);
    } catch (error) {
        console.error("Gagal men-decode token:", error);
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [authTokens, setAuthTokens] = useState(() =>
        localStorage.getItem('authTokens') ? JSON.parse(localStorage.getItem('authTokens')) : null
    );
    const [user, setUser] = useState(null); // Mulai dengan user null
    const [loading, setLoading] = useState(true); // Mulai dengan loading true
    const navigate = useNavigate();

    // useEffect untuk men-decode token saat komponen pertama kali dimuat
    useEffect(() => {
        const bootstrapAuth = async () => {
            if (authTokens) {
                const decodedUser = await decodeToken(authTokens.access);
                setUser(decodedUser);
            }
            setLoading(false);
        };
        bootstrapAuth();
    }, []); // Hanya berjalan sekali saat startup

    const login = async (username, password) => {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/token/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await response.json();
            if (response.ok) {
                const decodedUser = await decodeToken(data.access);
                setAuthTokens(data);
                setUser(decodedUser);
                localStorage.setItem('authTokens', JSON.stringify(data));
                navigate("/");
                return { success: true };
            } else {
                return { success: false, message: data.detail || "Terjadi kesalahan." };
            }
        } catch (error) {
            return { success: false, message: "Tidak dapat terhubung ke server." };
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setAuthTokens(null);
        setUser(null);
        localStorage.removeItem('authTokens');
        navigate("/login");
    };

    const contextData = {
        user,
        authTokens,
        login,
        logout,
        loading
    };

    // Tidak perlu useEffect kedua yang memantau authTokens
    
    return (
        <AuthContext.Provider value={contextData}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};