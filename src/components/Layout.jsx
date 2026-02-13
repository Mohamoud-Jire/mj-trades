import React, { useState } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    Users,
    Settings,
    LogOut,
    Menu,
    X,
    Bell,
    Search,
    MessageSquare,
    TrendingUp,
    FileText
} from 'lucide-react';
import Button from './Button';
import Logo from './Logo';
import { clsx } from 'clsx';
import { useAuth } from '../context/AuthContext';

const SidebarItem = ({ icon: Icon, label, to, onClick }) => {
    return (
        <NavLink
            to={to}
            onClick={onClick}
            className={({ isActive }) =>
                clsx(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mb-1',
                    isActive
                        ? 'bg-[var(--primary)]/10 text-[var(--primary)] font-medium'
                        : 'text-[var(--text-muted)] hover:bg-[var(--bg-card)] hover:text-[var(--text-main)]'
                )
            }
        >
            <Icon size={20} />
            <span>{label}</span>
        </NavLink>
    );
};

const Layout = ({ type = 'student' }) => {
    const { currentUser, logout } = useAuth();
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const studentLinks = [
        { icon: LayoutDashboard, label: 'Dashboard', to: '/' },
        { icon: BookOpen, label: 'My Courses', to: '/courses' },
        { icon: Users, label: 'Mentorship', to: '/mentorship' },
    ];

    const adminLinks = [
        { icon: LayoutDashboard, label: 'Dashboard', to: '/admin' },
        { icon: BookOpen, label: 'Manage Courses', to: '/admin/courses' },
        { icon: Users, label: 'User Management', to: '/admin/users' },
        { icon: FileText, label: 'Subscriptions', to: '/admin/subscriptions' },
    ];

    const links = type === 'admin' ? adminLinks : studentLinks;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-[var(--bg-dark)] flex">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={clsx(
                    "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0B1120] border-r border-[var(--border-color)] transform transition-transform duration-200 ease-in-out flex flex-col",
                    isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                )}
            >
                <div className="h-16 flex items-center px-6 border-b border-[var(--border-color)]">
                    <Logo size="sm" />
                    <div className="ml-auto">
                        <p className="text-[10px] text-[var(--primary)] font-bold tracking-wider">{type === 'admin' ? 'ADMIN' : 'STUDENT'}</p>
                    </div>
                </div>

                <nav className="flex-1 p-4 overflow-y-auto">
                    <p className="px-4 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2 mt-2">
                        Menu
                    </p>
                    {links.map((link) => (
                        <SidebarItem
                            key={link.to}
                            {...link}
                            onClick={() => setSidebarOpen(false)}
                        />
                    ))}
                </nav>

                <div className="p-4 border-t border-[var(--border-color)]">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] w-full transition-colors"
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-16 border-b border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
                    <button
                        className="lg:hidden p-2 text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu size={24} />
                    </button>

                    <div className="hidden md:flex relative max-w-md w-full ml-4">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                        <input
                            type="text"
                            placeholder="Search courses, students..."
                            className="w-full pl-10 pr-4 py-2 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-lg text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)] transition-colors"
                        />
                    </div>

                    <div className="flex items-center gap-4 ml-auto">
                        <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text-main)] relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[var(--primary)]"></span>
                        </button>

                        <div className="h-8 w-[1px] bg-[var(--border-color)] mx-2 hidden md:block"></div>

                        <div className="flex items-center gap-3">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-medium leading-none">
                                    {currentUser ? currentUser.name : (type === 'admin' ? 'Admin User' : 'Student')}
                                </p>
                                <p className="text-xs text-[var(--primary)] mt-1">
                                    {currentUser?.role === 'Admin' ? 'HEAD MENTOR' : 'PRO MEMBER'}
                                </p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-[var(--bg-dark)] border border-[var(--border-color)] flex items-center justify-center overflow-hidden">
                                <img
                                    src={currentUser?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${type === 'admin' ? 'admin' : 'student'}`}
                                    alt="Avatar"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
