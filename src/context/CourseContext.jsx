import React, { createContext, useContext, useState, useEffect } from 'react';

const CourseContext = createContext();

export const useCourses = () => {
    const context = useContext(CourseContext);
    if (!context) {
        throw new Error('useCourses must be used within a CourseProvider');
    }
    return context;
};

export const CourseProvider = ({ children }) => {
    // Load courses from localStorage if present, otherwise use defaults
    const initialCourses = () => {
        try {
            const raw = localStorage.getItem('mj_courses');
            if (raw) return JSON.parse(raw);
        } catch (e) {
            // ignore parse errors
        }

        return [
            { id: 1, title: 'Forex Basics for Beginners', price: 149.00, students: 1248, date: 'Oct 12, 2023', color: 'bg-yellow-500', description: 'Master the fundamentals of Forex trading.' },
            { id: 2, title: 'Advanced Price Action Mastery', price: 499.00, students: 856, date: 'Nov 05, 2023', color: 'bg-teal-500', description: 'Deep dive into price action strategies.' },
            { id: 3, title: 'Risk Management Psychology', price: 199.00, students: 432, date: 'Dec 20, 2023', color: 'bg-pink-500', description: 'Learn to manage your psychology and risk.' },
        ];
    };

    const [courses, setCourses] = useState(initialCourses);

    // Persist courses to localStorage whenever they change
    useEffect(() => {
        try {
            localStorage.setItem('mj_courses', JSON.stringify(courses));
        } catch (e) {
            // ignore storage errors
        }
    }, [courses]);

    const addCourse = (courseData) => {
        const newCourse = {
            id: courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1,
            title: courseData.title,
            price: parseFloat(courseData.price),
            videoUrl: courseData.videoUrl,
            description: courseData.description,
            students: 0,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            color: ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500'][Math.floor(Math.random() * 4)]
        };
        setCourses([...courses, newCourse]);
        return newCourse;
    };

    const deleteCourse = (id) => {
        setCourses(courses.filter(c => c.id !== id));
    };

    const getCourseById = (id) => {
        return courses.find(c => c.id === id);
    };

    const value = {
        courses,
        addCourse,
        deleteCourse,
        getCourseById
    };

    return (
        <CourseContext.Provider value={value}>
            {children}
        </CourseContext.Provider>
    );
};
