import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, BookOpen, Clock, Activity, Plus, Mail, Download, Globe, LogOut } from 'lucide-react';
import Button from '../../components/Button';

const AdminStatCard = ({ icon: Icon, label, value, subtext, trend, active }) => (
    <div className="bg-[var(--bg-card)] p-6 rounded-2xl border border-[var(--border-color)] relative overflow-hidden">
        {active && (
            <div className="absolute top-4 right-4 text-[10px] bg-cyan-900/50 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-800 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span> Active
            </div>
        )}
        {trend && (
            <div className="absolute top-4 right-4 text-[10px] bg-[var(--success)]/10 text-[var(--success)] px-2 py-0.5 rounded-full border border-[var(--success)]/20 flex items-center gap-1">
                {trend}
            </div>
        )}

        <div className="p-3 w-fit rounded-lg bg-[var(--bg-dark)] border border-[var(--border-color)] text-[var(--primary)] mb-4">
            <Icon size={24} />
        </div>

        <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-1">{label}</p>
        <h3 className="text-4xl font-bold mb-2">{value}</h3>
        <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
            {subtext}
        </p>
    </div>
);

const ActivityItem = ({ user, action, time, icon: Icon, color }) => (
    <div className="flex items-start gap-4 p-4 hover:bg-[var(--bg-dark)] rounded-lg transition-colors cursor-pointer">
        <div className={`p-2 rounded-full ${color}`}>
            <Icon size={16} />
        </div>
        <div className="flex-1">
            <p className="text-sm">
                <span className="font-medium text-[var(--primary)]">{user}</span> {action}
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-1">{time}</p>
        </div>
    </div>
);

const AdminDashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Dashboard Overview</h1>
                    <p className="text-[var(--text-muted)]">Welcome back, Academy Administrator.</p>
                </div>
                <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="flex items-center gap-2 hover:text-[var(--danger)] hover:border-[var(--danger)] shrink-0"
                >
                    <LogOut size={18} />
                    <span className="hidden sm:inline">Logout</span>
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <AdminStatCard
                    icon={Users}
                    label="Total Students"
                    value="1,248"
                    subtext="Updated 2 hours ago"
                    trend="+ 12.5%"
                />
                <AdminStatCard
                    icon={BookOpen}
                    label="Total Courses"
                    value="24"
                    subtext="Last course added 3 days ago"
                />
                <AdminStatCard
                    icon={Clock}
                    label="Active Sessions"
                    value="86"
                    subtext="Next session in 45 mins"
                    active
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
                    <div className="p-6 border-b border-[var(--border-color)] flex items-center justify-between">
                        <h3 className="text-lg font-bold">Recent Student Activity</h3>
                        <Button variant="ghost" size="sm">View All</Button>
                    </div>
                    <div className="p-2 space-y-1">
                        <ActivityItem
                            user="Marcus Wright"
                            action="enrolled in Advanced ICT Strategies"
                            time="12 minutes ago"
                            icon={Users}
                            color="bg-blue-500/10 text-blue-500"
                        />
                        <ActivityItem
                            user="Sarah Chen"
                            action="completed Risk Management 101"
                            time="1 hour ago"
                            icon={Activity}
                            color="bg-[var(--success)]/10 text-[var(--success)]"
                        />
                        <ActivityItem
                            user="David Kim"
                            action="renewed membership for VIP Masterclass"
                            time="3 hours ago"
                            icon={Activity}
                            color="bg-purple-500/10 text-purple-500"
                        />
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6">
                        <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <Button
                                fullWidth
                                onClick={() => navigate('/admin/courses?action=add')}
                                className="bg-[var(--primary)] text-[var(--bg-dark)] hover:bg-[var(--primary-hover)] font-bold"
                            >
                                <Plus size={18} className="mr-2" /> Create New Course
                            </Button>
                            <Button fullWidth variant="secondary" className="border border-[var(--border-color)]">
                                <Mail size={18} className="mr-2" /> Broadcast Email
                            </Button>
                            <Button fullWidth variant="secondary" className="border border-[var(--border-color)]">
                                <Download size={18} className="mr-2" /> Export Stats
                            </Button>
                        </div>
                    </div>

                    <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Enrollment Map</p>
                        </div>
                        <div className="h-32 bg-[var(--bg-dark)] rounded-lg relative overflow-hidden flex items-center justify-center border border-[var(--border-color)]">
                            <Globe className="text-[var(--border-color)]" size={64} />
                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)] to-transparent opacity-50"></div>
                            <p className="absolute bottom-2 text-xs text-[var(--text-muted)]">Global Distribution</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
