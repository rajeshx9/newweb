
import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

// Function to get initial state from localStorage
const getInitialState = (key, defaultValue) => {
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error(error);
        return defaultValue;
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => getInitialState('auth_user', null));
    const [mockUsers, setMockUsers] = useState(() => getInitialState('mock_users', []));

    // Effect to save state to localStorage whenever it changes
    useEffect(() => {
        window.localStorage.setItem('auth_user', JSON.stringify(user));
    }, [user]);

    useEffect(() => {
        window.localStorage.setItem('mock_users', JSON.stringify(mockUsers));
    }, [mockUsers]);

    const register = (userData) => {
        return new Promise((resolve) => {
            const uniqueId = `${userData.role.slice(0, 3).toUpperCase()}-${Date.now().toString().slice(-6)}`;
            const newUser = { ...userData, uniqueId };
            setMockUsers(prevUsers => [...prevUsers, newUser]);
            resolve(newUser);
        });
    };

    const login = (uniqueId, password) => {
        return new Promise((resolve, reject) => {
            const foundUser = mockUsers.find(u => u.uniqueId === uniqueId && u.password === password);
            if (foundUser) {
                setUser(foundUser);
                resolve(foundUser);
            } else {
                reject('Invalid unique ID or password.');
            }
        });
    };

    const logout = () => {
        setUser(null);
    };

    const updateUser = (updatedData) => {
        return new Promise((resolve) => {
            if (!user) return resolve(null); // Or reject

            const updatedUser = { ...user, ...updatedData };
            setUser(updatedUser);

            setMockUsers(prevUsers => {
                const userIndex = prevUsers.findIndex(u => u.uniqueId === user.uniqueId);
                if (userIndex > -1) {
                    const newUsers = [...prevUsers];
                    newUsers[userIndex] = updatedUser;
                    return newUsers;
                }
                return prevUsers; // Should not happen if user is logged in
            });
            resolve(updatedUser);
        });
    };

    const value = { user, login, logout, register, updateUser };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook to use the auth context
export const useAuth = () => {
    return useContext(AuthContext);
};
