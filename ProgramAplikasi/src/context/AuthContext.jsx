import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Demo users for development
  const demoUsers = [
    {
      id: "1",
      username: "admin",
      password: "admin123",
      role: "admin",
      email: "admin@musicrec.com",
    },
    {
      id: "2",
      username: "user",
      password: "user123",
      role: "user",
      email: "user@musicrec.com",
      preferredGenres: ["Pop", "Rock"],
      preferredMoods: ["Happy", "Energetic"],
      preferredTempo: "Medium",
    },
  ];

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem("user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (username, password) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const foundUser = demoUsers.find(
        (u) => u.username === username && u.password === password,
      );

      if (foundUser) {
        const { password: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        localStorage.setItem("user", JSON.stringify(userWithoutPassword));
        return true;
      } else {
        setError("Username atau password salah");
        return false;
      }
    } catch (err) {
      setError("Terjadi kesalahan saat login");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (username, password, email) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Check if user already exists
      const existingUser = demoUsers.find(
        (u) => u.username === username || u.email === email,
      );
      if (existingUser) {
        setError("Username atau email sudah digunakan");
        return false;
      }

      // Create new user (in real app, this would be sent to backend)
      const newUser = {
        id: Date.now().toString(),
        username,
        role: "user",
        email,
      };

      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
      return true;
    } catch (err) {
      setError("Terjadi kesalahan saat mendaftar");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    setError(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isLoading,
    error,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
