import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Play, Search, Filter, Clock, Award } from 'lucide-react';
import Button from "../../components/Button";
import { useAuth } from "../../context/AuthContext";
import { useCourses } from "../../context/CourseContext";

const MyCourses = () => {
    const { currentUser } = useAuth();
    const { courses } = useCourses();
    const navigate = useNavigate();

    const assignedCourses = courses.filter(course =>
        currentUser?.assignedCourses?.includes(course.id)
    );

    return (
        <div className="p-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">My Courses</h1>
                    <p className="text-[var(--text-muted)]">Manage and continue your education.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative hidden sm:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
                        <input
                            type="text"
                            placeholder="Search your courses..."
                            className="pl-10 pr-4 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg text-sm focus:outline-none focus:border-[var(--primary)]"
                        />
                    </div>
                    <Button variant="outline" size="sm">
                        <Filter size={16} className="mr-2" /> Filter
                    </Button>
                </div>
            </div>

            {assignedCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {assignedCourses.map(course => (
                        <div key={course.id} className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden group hover:border-[var(--primary)]/50 transition-all flex flex-col">
                            <div className="h-40 relative flex items-center justify-center bg-[var(--bg-dark)]">
                                <div className={`w-16 h-16 rounded-xl ${course.color} flex items-center justify-center text-white text-2xl font-bold`}>
                                    {course.title.charAt(0)}
                                </div>
                                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-white border border-white/10 uppercase">
                                    Enrolled
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="font-bold mb-2 group-hover:text-[var(--primary)] transition-colors">{course.title}</h3>
                                <p className="text-xs text-[var(--text-muted)] mb-4 line-clamp-2">{course.description}</p>

                                <div className="mt-auto space-y-4">
                                    <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)]">
                                        <div className="flex items-center gap-1">
                                            <Clock size={12} /> 6h 30m Total
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Award size={12} /> Certificate
                                        </div>
                                    </div>
                                    <Button
                                        fullWidth
                                        onClick={() => navigate(`/courses/${course.id}`)}
                                        className="bg-[var(--primary)] text-[var(--bg-dark)] hover:bg-[var(--primary-hover)] font-bold py-2"
                                    >
                                        <Play size={14} className="mr-2 fill-current" /> Continue
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-[var(--bg-card)] border border-[var(--border-color)] border-dashed rounded-3xl p-20 text-center">
                    <div className="w-20 h-20 bg-[var(--bg-dark)] border border-[var(--border-color)] rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <BookOpen size={32} className="text-[var(--text-muted)]" />
                    </div>
                    <h2 className="text-xl font-bold mb-2">Academic Portal Empty</h2>
                    <p className="text-[var(--text-muted)] max-w-sm mx-auto mb-8">
                        You don't have any courses assigned to your profile yet. Please contact your mentor or support to activate your curriculum.
                    </p>
                    <Button variant="outline" className="border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)]/10">
                        Explore Academy
                    </Button>
                </div>
            )}
        </div>
    );
};

export default MyCourses;
