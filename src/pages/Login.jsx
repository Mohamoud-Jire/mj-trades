import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Logo from '../components/Logo';
import { useUsers } from '../context/UserContext';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const { authenticateUser } = useUsers();
    const { login } = useAuth();
    const [role, setRole] = useState('student'); // 'student' or 'admin'
    const [isLoading, setIsLoading] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);

            // Authenticate user
            const user = authenticateUser(username, password);

            if (!user) {
                setError('Incorrect username or password');
                return;
            }

            // Check if role matches
            if (role === 'admin' && user.role !== 'Admin') {
                setError('This account is not an admin account. Please switch to Student tab.');
                return;
            }

            if (role === 'student' && user.role === 'Admin') {
                setError('Admin accounts must use the Admin tab to login.');
                return;
            }

            // Login successful
            login(user);

            // Navigate based on role
            if (user.role === 'Admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        }, 1000);
    };

    const handleRoleChange = (newRole) => {
        setRole(newRole);
        setError('');
        setUsername('');
        setPassword('');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--bg-dark)] relative overflow-hidden">
            {/* Background Glow Effect */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[var(--primary)] rounded-full blur-[128px] opacity-10 pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[128px] opacity-10 pointer-events-none"></div>

            <div className="w-full max-w-md space-y-8 relative z-10">
                <div className="text-center">
                    <div className="inline-flex justify-center mb-6">
                        <Logo size="lg" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">
                        MJ Trades Academy
                    </h2>
                    <p className="mt-2 text-sm text-[var(--text-muted)]">
                        Welcome back! Please enter your details below.
                    </p>
                </div>

                <div className="bg-[var(--bg-card)] p-8 rounded-2xl shadow-xl border border-[var(--border-color)]">
                    {/* Role Tabs */}
                    <div className="flex gap-2 mb-6 p-1 bg-[var(--bg-dark)] rounded-lg">
                        <button
                            type="button"
                            onClick={() => handleRoleChange('student')}
                            className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all ${role === 'student'
                                    ? 'bg-[var(--primary)] text-[var(--bg-dark)] shadow-lg'
                                    : 'text-[var(--text-muted)] hover:text-white'
                                }`}
                        >
                            <User size={16} className="inline mr-2" />
                            Student
                        </button>
                        <button
                            type="button"
                            onClick={() => handleRoleChange('admin')}
                            className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all ${role === 'admin'
                                    ? 'bg-[var(--primary)] text-[var(--bg-dark)] shadow-lg'
                                    : 'text-[var(--text-muted)] hover:text-white'
                                }`}
                        >
                            <ShieldCheck size={16} className="inline mr-2" />
                            Admin
                        </button>
                    </div>

                    <form className="space-y-6" onSubmit={handleLogin}>
                        {error && (
                            <div className="p-3 rounded-lg bg-[var(--danger)]/10 border border-[var(--danger)]/20 flex items-start gap-2">
                                <AlertCircle size={18} className="text-[var(--danger)] mt-0.5 flex-shrink-0" />
                                <p className="text-sm text-[var(--danger)]">{error}</p>
                            </div>
                        )}

                        <Input
                            label="Username"
                            icon={User}
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />

                        <Input
                            label="Password"
                            type="password"
                            icon={Lock}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <Button
                            type="submit"
                            fullWidth
                            size="lg"
                            isLoading={isLoading}
                            className="bg-gradient-to-r from-[var(--primary)] to-teal-400 hover:to-teal-500 text-[var(--bg-dark)] font-bold shadow-[0_0_20px_-5px_rgba(45,212,191,0.5)]"
                        >
                            Sign In <ArrowRight size={18} className="ml-2" />
                        </Button>

                        <p className="text-center text-xs text-[var(--text-muted)] pt-4">
                            By logging in, you agree to our <a href="#" className="underline hover:text-white">Terms of Service</a> and <a href="#" className="underline hover:text-white">Privacy Policy</a>.
                        </p>
                    </form>

                    {/* Helper text for demo */}
                    <div className="mt-4 text-center">
                        <p className="text-[10px] text-[var(--text-muted)] bg-[var(--bg-dark)]/50 p-2 rounded border border-[var(--border-color)] inline-block">
                            Demo Credentials: <br />
                            {role === 'admin' ? 'User: admin | Pass: admin123' : 'User: student | Pass: student123'}
                        </p>
                    </div>

                    {/* Registration Link */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-[var(--text-muted)]">
                            Don't have an account?{' '}
                            <button
                                type="button"
                                onClick={() => navigate('/register')}
                                className="text-[var(--primary)] hover:underline font-medium"
                            >
                                Create one here
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
