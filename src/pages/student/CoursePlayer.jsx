import React, { useState } from 'react';
import { Play, CheckCircle, Lock, Download, FileText, ChevronDown, ChevronRight, Menu } from 'lucide-react';
import Button from '../../components/Button';
import { clsx } from 'clsx';

const modules = [
    {
        title: "Module 1: Getting Started",
        lessons: [
            { id: 1, title: "Welcome to the Course", duration: "2:15", completed: true },
            { id: 2, title: "Setting Up Your Charts", duration: "15:30", completed: true },
            { id: 3, title: "Understanding Market Structure", duration: "25:00", completed: true },
        ]
    },
    {
        title: "Module 2: Technical Analysis",
        lessons: [
            { id: 4, title: "Support & Resistance", duration: "18:45", completed: false, current: true },
            { id: 5, title: "Trendlines & Channels", duration: "22:10", completed: false },
            { id: 6, title: "Candle Patterns", duration: "30:00", completed: false, locked: true },
        ]
    },
    {
        title: "Module 3: Risk Management",
        lessons: [
            { id: 7, title: "The 1% Rule", duration: "12:00", completed: false, locked: true },
            { id: 8, title: "Position Sizing", duration: "15:45", completed: false, locked: true },
        ]
    }
];

const CoursePlayer = () => {
    const [activeTab, setActiveTab] = useState('overview'); // overview, resources, discussion
    const [expandedModules, setExpandedModules] = useState({ 0: true, 1: true });

    const toggleModule = (index) => {
        setExpandedModules(prev => ({ ...prev, [index]: !prev[index] }));
    };

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] -m-4 lg:-m-8">
            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full overflow-y-auto bg-[var(--bg-dark)]">
                {/* Video Player Placeholder */}
                <div className="aspect-video bg-black relative flex items-center justify-center group">
                    {/* Thumbnail/Poster */}
                    <div className="absolute inset-0 bg-slate-900">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    </div>

                    <button className="h-20 w-20 bg-[var(--primary)] rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform z-10">
                        <Play fill="currentColor" size={32} className="ml-2" />
                    </button>

                    <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                        <h1 className="text-2xl font-bold text-white mb-2">Support & Resistance</h1>
                        <p className="text-slate-300">Module 2: Technical Analysis • Lesson 4</p>
                    </div>
                </div>

                {/* Content Tabs */}
                <div className="flex-1 p-6 lg:p-8">
                    <div className="border-b border-[var(--border-color)] mb-6">
                        <nav className="flex gap-6">
                            {['Overview', 'Resources', 'Discussion'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab.toLowerCase())}
                                    className={clsx(
                                        "pb-4 text-sm font-medium border-b-2 transition-colors",
                                        activeTab === tab.toLowerCase()
                                            ? "border-[var(--primary)] text-[var(--primary)]"
                                            : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]"
                                    )}
                                >
                                    {tab}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {activeTab === 'overview' && (
                        <div className="max-w-3xl space-y-6">
                            <div>
                                <h2 className="text-xl font-bold mb-4">About this lesson</h2>
                                <p className="text-[var(--text-muted)] leading-relaxed">
                                    In this lesson, we dive deep into the core concepts of Support and Resistance. You'll learn how to identify key levels on the chart, distinguish between major and minor zones, and how to use them for high-probability entry and exit points.
                                </p>
                            </div>

                            <div className="bg-[var(--bg-card)] p-4 rounded-lg border border-[var(--border-color)]">
                                <h3 className="font-bold mb-2">Key Takeaways</h3>
                                <ul className="list-disc list-inside space-y-1 text-[var(--text-muted)]">
                                    <li>How to draw zones correctly (wicks vs bodies)</li>
                                    <li>The concept of Role Reversal (Support becoming Resistance)</li>
                                    <li>Dynamic S&R using Moving Averages</li>
                                </ul>
                            </div>
                        </div>
                    )}

                    {activeTab === 'resources' && (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-[var(--bg-card)] rounded-lg border border-[var(--border-color)] hover:border-[var(--primary)] transition-colors cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-[var(--bg-dark)] rounded text-[var(--primary)]">
                                        <FileText size={24} />
                                    </div>
                                    <div>
                                        <p className="font-medium group-hover:text-[var(--primary)] transition-colors">Lesson Cheat Sheet</p>
                                        <p className="text-xs text-[var(--text-muted)]">PDF • 2.4 MB</p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="sm"><Download size={18} /></Button>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-[var(--bg-card)] rounded-lg border border-[var(--border-color)] hover:border-[var(--primary)] transition-colors cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-[var(--bg-dark)] rounded text-purple-400">
                                        <FileText size={24} />
                                    </div>
                                    <div>
                                        <p className="font-medium group-hover:text-purple-400 transition-colors">Risk Reward Template</p>
                                        <p className="text-xs text-[var(--text-muted)]">Excel • 150 KB</p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="sm"><Download size={18} /></Button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'discussion' && (
                        <div className="text-center py-12 text-[var(--text-muted)]">
                            <p>Discussion forum would go here.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Sidebar / Playlist */}
            <div className="w-full lg:w-96 bg-[var(--bg-card)] border-l border-[var(--border-color)] flex flex-col h-full lg:h-auto overflow-y-auto">
                <div className="p-4 border-b border-[var(--border-color)]">
                    <h3 className="font-bold">Course Content</h3>
                    <p className="text-xs text-[var(--text-muted)] mt-1">36% Completed</p>
                    <div className="h-1 bg-[var(--bg-dark)] rounded-full mt-3 overflow-hidden">
                        <div className="h-full bg-[var(--primary)] w-[36%]"></div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {modules.map((module, index) => (
                        <div key={index} className="border-b border-[var(--border-color)] last:border-0">
                            <button
                                onClick={() => toggleModule(index)}
                                className="w-full flex items-center justify-between p-4 hover:bg-[var(--bg-dark)]/50 transition-colors"
                            >
                                <span className="font-semibold text-sm">{module.title}</span>
                                {expandedModules[index] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                            </button>

                            {expandedModules[index] && (
                                <div className="bg-[var(--bg-dark)]/30">
                                    {module.lessons.map((lesson) => (
                                        <button
                                            key={lesson.id}
                                            className={clsx(
                                                "w-full flex items-center gap-3 p-3 pl-6 hover:bg-[var(--bg-card)] transition-colors text-left relative",
                                                lesson.current && "bg-[var(--primary)]/10 text-[var(--primary)] border-r-2 border-[var(--primary)]",
                                                lesson.locked && "opacity-50 cursor-not-allowed"
                                            )}
                                        >
                                            <div className="min-w-[20px]">
                                                {lesson.completed ? (
                                                    <CheckCircle size={16} className="text-[var(--success)]" />
                                                ) : lesson.locked ? (
                                                    <Lock size={16} />
                                                ) : (
                                                    <Play size={16} className={lesson.current ? "fill-current" : ""} />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium truncate">{lesson.title}</p>
                                                <p className="text-xs text-[var(--text-muted)] mt-0.5">{lesson.duration}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CoursePlayer;
