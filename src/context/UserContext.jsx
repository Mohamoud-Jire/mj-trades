import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUsers = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUsers must be used within a UserProvider');
    }
    return context;
};

export const UserProvider = ({ children }) => {
    // Load users from localStorage if present, otherwise use defaults
    const initialUsers = () => {
        try {
            const raw = localStorage.getItem('mj_users');
            if (raw) return JSON.parse(raw);
        } catch (e) {
            // ignore parse errors
        }

        return [
            {
                id: 1,
                name: 'Alex Thompson',
                email: 'alex@example.com',
                username: 'student',
                password: 'student123',
                role: 'Student',
                status: 'Active',
                joinDate: 'Jan 15, 2024',
                assignedCourses: [1, 2, 3], // Store course IDs
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
            },
            {
                id: 2,
                name: 'Sarah Jenkins',
                email: 'sarah@example.com',
                username: 'sarah_j',
                password: 'password123',
                role: 'Student',
                status: 'Active',
                joinDate: 'Feb 20, 2024',
                assignedCourses: [1, 2],
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
            },
            {
                id: 3,
                name: 'Marcus Wright',
                email: 'marcus@example.com',
                username: 'marcus_w',
                password: 'password123',
                role: 'Student',
                status: 'Inactive',
                joinDate: 'Mar 10, 2024',
                assignedCourses: [1],
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus'
            },
            {
                id: 4,
                name: 'Admin User',
                email: 'admin@mjtrades.com',
                username: 'admin',
                password: 'admin123',
                role: 'Admin',
                status: 'Active',
                joinDate: 'Jan 01, 2024',
                assignedCourses: [],
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
            }
        ];
    };

    const [users, setUsers] = useState(initialUsers);

    // Persist users to localStorage whenever they change
    useEffect(() => {
        try {
            localStorage.setItem('mj_users', JSON.stringify(users));
        } catch (e) {
            // ignore storage errors
        }
    }, [users]);

    const addUser = (userData, options = {}) => {
        // New students should have zero assigned courses by default
        const defaultAssigned = options.assignedCourses || [];

        const newUser = {
            id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
            name: userData.fullName,
            email: userData.email,
            username: userData.username,
            password: userData.password,
            role: 'Student',
            status: 'Active',
            joinDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            assignedCourses: defaultAssigned,
            learningHours: 0,
            achievements: 0,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username}`
        };
        setUsers(prev => [...prev, newUser]);
        return newUser;
    };

    const updateUser = (id, updates) => {
        setUsers(users.map(user =>
            user.id === id ? { ...user, ...updates } : user
        ));
    };

    const deleteUser = (id) => {
        setUsers(users.filter(user => user.id !== id));
    };

    const getUserByUsername = (username) => {
        return users.find(user => user.username === username);
    };

    const authenticateUser = (username, password) => {
        const user = users.find(u => u.username === username && u.password === password);
        return user || null;
    };

    const assignCoursesToUsers = (userIds, courseIds) => {
        setUsers(prevUsers => prevUsers.map(user => {
            if (userIds.includes(user.id)) {
                // Add new courses without duplicating
                const updatedCourses = [...new Set([...user.assignedCourses, ...courseIds])];
                return { ...user, assignedCourses: updatedCourses };
            }
            return user;
        }));
    };

    const value = {
        users,
        addUser,
        updateUser,
        deleteUser,
        getUserByUsername,
        authenticateUser,
        assignCoursesToUsers
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};
