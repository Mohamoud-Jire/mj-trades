import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, CheckCircle, Clock, Award, BookOpen, Calendar, Video, LogOut, Users, FileText } from 'lucide-react';
import Button from '../../components/Button';
import { clsx } from 'clsx';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';

const StatCard = ({ icon: Icon, label, value, subtext }) => (
    <div className="bg-[var(--bg-card)] p-6 rounded-2xl border border-[var(--border-color)]">
        <div className="flex items-start justify-between">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <div className="p-2 rounded-lg bg-[var(--bg-dark)] text-[var(--primary)] border border-[var(--border-color)]">
                        <Icon size={20} />
                    </div>
                    <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{label}</span>
                </div>
                <h3 className="text-3xl font-bold mt-4">{value}</h3>
                <p className="text-sm text-[var(--text-muted)] mt-1">{subtext}</p>
            </div>
        </div>
    </div>
);

const CourseCard = ({ title, description, progress, level, image, color }) => (
    <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden flex flex-col h-full group hover:border-[var(--primary)]/50 transition-all">
        <div className="h-48 relative overflow-hidden flex items-center justify-center bg-[var(--bg-dark)]">
            <div className={`w-24 h-24 rounded-2xl ${color} flex items-center justify-center text-white text-3xl font-bold shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                {title.charAt(0)}
            </div>
            <span className={clsx(
                "absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide",
                level === 'Beginner' ? 'bg-cyan-500/20 text-cyan-400' :
                    level === 'Advanced' ? 'bg-purple-500/20 text-purple-400' :
                        'bg-[var(--primary)]/20 text-[var(--primary)]'
            )}>
                {level || 'Beginner'}
            </span>
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] to-transparent opacity-60"></div>
        </div>

        <div className="p-6 flex-1 flex flex-col">
            <h3 className="text-lg font-bold mb-2 group-hover:text-[var(--primary)] transition-colors">{title}</h3>
            <p className="text-sm text-[var(--text-muted)] mb-4 line-clamp-2">{description}</p>

            <div className="mt-auto">
                <div className="flex justify-between text-xs mb-2">
                    <span className="text-[var(--text-muted)]">Progress</span>
                    <span className="text-[var(--primary)] font-mono">{progress || 0}%</span>
                </div>
                <div className="h-2 bg-[var(--bg-dark)] rounded-full mb-6 overflow-hidden">
                    <div
                        className="h-full bg-[var(--primary)] rounded-full"
                        style={{ width: `${progress || 0}%` }}
                    ></div>
                </div>
                <Button fullWidth size="sm" className="bg-[var(--primary)] text-[var(--bg-dark)] hover:bg-[var(--primary-hover)] font-bold">
                    <Play size={16} className="mr-2 fill-current" />
                    Continue Learning
                </Button>
            </div>
        </div>
    </div>
);

const Dashboard = () => {
    const { currentUser, logout } = useAuth();
    const { courses } = useCourses();
    const navigate = useNavigate();

    const assignedCourses = courses.filter(course =>
        currentUser?.assignedCourses?.includes(course.id)
    );

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Welcome, {currentUser?.name || 'Student'}
                    </h1>
                    <p className="text-[var(--text-muted)]">Student ID: #MT-{currentUser?.id || '00000'}</p>
                </div>
                <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="flex items-center gap-2 hover:text-[var(--danger)] hover:border-[var(--danger)]"
                >
                    <LogOut size={18} />
                    <span className="hidden sm:inline">Logout</span>
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={BookOpen} label="My Courses" value={assignedCourses.length} subtext="Active Enrollments" />
                <StatCard icon={CheckCircle} label="Completed" value="0" subtext="Courses Finished" />
                <StatCard icon={Clock} label="Learning Hours" value={`${currentUser?.learningHours || 0}h`} subtext="Across all platforms" />
                <StatCard icon={Award} label="Achievements" value={currentUser?.achievements || 0} subtext="Unlocked rewards" />
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Continue Learning */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold">Your Learning Journey</h2>
                        <button className="text-[var(--primary)] text-sm font-semibold hover:underline">View All Courses</button>
                    </div>

                    {assignedCourses.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {assignedCourses.map(course => (
                                <CourseCard
                                    key={course.id}
                                    title={course.title}
                                    description={course.description}
                                    progress={Math.floor(Math.random() * 40)} // Random progress for UI
                                    level="Intermediate"
                                    color={course.color}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] border-dashed rounded-2xl p-12 text-center">
                            <BookOpen size={48} className="mx-auto text-[var(--text-muted)] mb-4" />
                            <h3 className="text-lg font-bold mb-2">No courses assigned yet</h3>
                            <p className="text-[var(--text-muted)] max-w-sm mx-auto">
                                Once an admin assigns courses to your account, they will appear here as part of your academy curriculum.
                            </p>
                        </div>
                    )}
                </div>

                {/* Sidebar Cards */}
                <div className="space-y-6">
                    {/* Next Session */}
                    <div className="bg-[var(--bg-card)] p-6 rounded-2xl border border-[var(--border-color)]">
                        <h3 className="font-bold flex items-center gap-2 mb-4 text-[var(--primary)]">
                            <Calendar size={18} /> Next Group Session
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm font-medium">Weekly Market Breakdown</p>
                                <p className="text-xs text-[var(--text-muted)]">Tomorrow at 8:00 PM EST</p>
                            </div>
                            <Button fullWidth variant="outline" size="sm" className="border-[var(--primary)]/30 text-[var(--primary)]">
                                <Video size={16} className="mr-2" /> Add to Calendar
                            </Button>
                        </div>
                    </div>

                    {/* Quick Access */}
                    <div className="bg-[var(--bg-card)] p-6 rounded-2xl border border-[var(--border-color)]">
                        <h3 className="font-bold mb-4">Quick Links</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <button className="flex flex-col items-center justify-center p-3 rounded-xl bg-[var(--bg-dark)] border border-[var(--border-color)] hover:border-[var(--primary)]/50 transition-all gap-2">
                                <Users size={18} className="text-[var(--primary)]" />
                                <span className="text-[10px] font-medium uppercase tracking-wider">Trading Mentors</span>
                            </button>
                            <button className="flex flex-col items-center justify-center p-3 rounded-xl bg-[var(--bg-dark)] border border-[var(--border-color)] hover:border-[var(--primary)]/50 transition-all gap-2">
                                <FileText size={18} className="text-purple-400" />
                                <span className="text-[10px] font-medium uppercase tracking-wider">Signals Log</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
