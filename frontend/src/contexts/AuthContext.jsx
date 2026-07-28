import { createContext, useState, useContext } from 'react';

export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [avatarUrl, setAvatarUrl] = useState(localStorage.getItem('avatarUrl') || null);
    const [email, setEmail] = useState(localStorage.getItem('email') || null);
    const [description, setDescription] = useState(localStorage.getItem('description') || null);
    const [role, setRole] = useState(localStorage.getItem('role') || null);

    return (
        <AuthContext.Provider value={{ 
            avatarUrl, setAvatarUrl,
            email, setEmail,
            description, setDescription,
            role, setRole
        }}>
            {children}
        </AuthContext.Provider>
    );
};
