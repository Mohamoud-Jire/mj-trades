import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Mail, ArrowRight, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Logo from '../components/Logo';
import { useUsers } from '../context/UserContext';

const Register = () => {
    const { addUser, getUserByUsername, users } = useUsers();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        username: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        // Full name validation
        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        } else if (users.some(u => u.email === formData.email)) {
            newErrors.email = 'Email already registered';
        }

        // Username validation
        if (!formData.username) {
            newErrors.username = 'Username is required';
        } else if (formData.username.length < 3) {
            newErrors.username = 'Username must be at least 3 characters';
        } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
            newErrors.username = 'Username can only contain letters, numbers, and underscores';
        } else if (getUserByUsername(formData.username)) {
            newErrors.username = 'Username already taken';
        }

        // Password validation
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        // Confirm password validation
        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);

        // Simulate API call for registration
        setTimeout(() => {
            // Add user to global state
            addUser(formData);

            setIsLoading(false);
            setSuccess(true);

            // Show success message then redirect to login
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        }, 1500);
    };

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        // Clear error for this field when user starts typing
        if (errors[field]) {
            setErrors({ ...errors, [field]: '' });
        }
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--bg-dark)]">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--success)]/20 mb-6">
                        <CheckCircle size={48} className="text-[var(--success)]" />
                    </div>
                    <h2 className="text-3xl font-bold mb-2">Registration Successful!</h2>
                    <p className="text-[var(--text-muted)] mb-4">Your account has been created successfully.</p>
                    <p className="text-sm text-[var(--text-muted)]">Redirecting to login page...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--bg-dark)] relative overflow-hidden">
            {/* Background Glow Effect */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[var(--primary)] rounded-full blur-[128px] opacity-10 pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[128px] opacity-10 pointer-events-none"></div>

            <div className="w-full max-w-2xl space-y-8 relative z-10">
                <div className="text-center">
                    <div className="inline-flex justify-center mb-6">
                        <Logo size="lg" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">
                        Create Your Account
                    </h2>
                    <p className="mt-2 text-sm text-[var(--text-muted)]">
                        Join MJ Trades Academy and start your trading journey today.
                    </p>
                </div>

                <div className="bg-[var(--bg-card)] p-8 rounded-2xl shadow-xl border border-[var(--border-color)]">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {/* Full Name */}
                        <Input
                            label="Full Name"
                            icon={User}
                            placeholder="Enter your full name"
                            value={formData.fullName}
                            onChange={(e) => handleChange('fullName', e.target.value)}
                            error={errors.fullName}
                        />

                        {/* Email */}
                        <Input
                            label="Email Address"
                            type="email"
                            icon={Mail}
                            placeholder="your.email@example.com"
                            value={formData.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            error={errors.email}
                        />

                        {/* Username */}
                        <Input
                            label="Username"
                            icon={User}
                            placeholder="Choose a unique username"
                            value={formData.username}
                            onChange={(e) => handleChange('username', e.target.value)}
                            error={errors.username}
                        />

                        {/* Password */}
                        <Input
                            label="Password"
                            type="password"
                            icon={Lock}
                            placeholder="Create a strong password"
                            value={formData.password}
                            onChange={(e) => handleChange('password', e.target.value)}
                            error={errors.password}
                        />

                        {/* Confirm Password */}
                        <Input
                            label="Confirm Password"
                            type="password"
                            icon={Lock}
                            placeholder="Re-enter your password"
                            value={formData.confirmPassword}
                            onChange={(e) => handleChange('confirmPassword', e.target.value)}
                            error={errors.confirmPassword}
                        />

                        {/* Terms and Conditions */}
                        <div className="flex items-start">
                            <input
                                id="terms"
                                name="terms"
                                type="checkbox"
                                required
                                className="h-4 w-4 mt-1 rounded border-[var(--border-color)] bg-[var(--bg-input)] text-[var(--primary)] focus:ring-[var(--primary)]"
                            />
                            <label htmlFor="terms" className="ml-2 block text-sm text-[var(--text-muted)]">
                                I agree to the{' '}
                                <a href="#" className="text-[var(--primary)] hover:underline">
                                    Terms of Service
                                </a>{' '}
                                and{' '}
                                <a href="#" className="text-[var(--primary)] hover:underline">
                                    Privacy Policy
                                </a>
                            </label>
                        </div>

                        <Button
                            type="submit"
                            fullWidth
                            size="lg"
                            isLoading={isLoading}
                            className="bg-gradient-to-r from-[var(--primary)] to-teal-400 hover:to-teal-500 text-[var(--bg-dark)] font-bold shadow-[0_0_20px_-5px_rgba(45,212,191,0.5)]"
                        >
                            Create Account <ArrowRight size={18} className="ml-2" />
                        </Button>

                        <p className="text-center text-sm text-[var(--text-muted)]">
                            Already have an account?{' '}
                            <button
                                type="button"
                                onClick={() => navigate('/login')}
                                className="text-[var(--primary)] hover:underline font-medium"
                            >
                                Sign in here
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
