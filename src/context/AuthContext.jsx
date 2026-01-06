import { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../data/mockData';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToast } = useToast();

    useEffect(() => {
        const storedUser = localStorage.getItem('petPlatformUser_v2');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const foundUser = mockUsers.find(u => u.email === email);
        if (foundUser) {
            // Create a fresh user object to avoid mutating mockData directly if we modify it later
            const sessionUser = { ...foundUser };
            setUser(sessionUser);
            localStorage.setItem('petPlatformUser_v2', JSON.stringify(sessionUser));
            addToast(`Welcome back, ${sessionUser.name}!`, 'success');
            return { success: true };
        }
        return { success: false, message: 'Invalid credentials' };
    };

    const register = async (name, email, password, role = 'user') => {
        const newUser = {
            id: String(Date.now()),
            name,
            email,
            role,
            savedPets: [],
            avatar: `https://ui-avatars.com/api/?name=${name}&background=random`
        };
        setUser(newUser);
        localStorage.setItem('petPlatformUser_v2', JSON.stringify(newUser));
        addToast('Account created successfully!', 'success');
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('petPlatformUser_v2');
        addToast('Logged out successfully', 'info');
    };

    const toggleFavorite = (petId) => {
        if (!user) return;

        let newSavedPets;
        if (user.savedPets?.includes(petId)) {
            newSavedPets = user.savedPets.filter(id => id !== petId);
        } else {
            newSavedPets = [...(user.savedPets || []), petId];
        }

        const updatedUser = { ...user, savedPets: newSavedPets };
        setUser(updatedUser);
        localStorage.setItem('petPlatformUser_v2', JSON.stringify(updatedUser));
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, toggleFavorite, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
