import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Plus, Edit, Users as UsersIcon, Trash2, X, Check } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { useCourses } from '../../context/CourseContext';
import { useUsers } from '../../context/UserContext';

const ManageCourses = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { courses, addCourse, deleteCourse } = useCourses();
    const { users, assignCoursesToUsers } = useUsers();

    const [showAddForm, setShowAddForm] = useState(false);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [studentSearchQuery, setStudentSearchQuery] = useState('');

    // Form state
    const [newCourse, setNewCourse] = useState({
        title: '',
        price: '',
        videoUrl: '',
        description: ''
    });

    // Assign modal state
    const [selectedStudents, setSelectedStudents] = useState([]);
    const [selectedCoursesForAssign, setSelectedCoursesForAssign] = useState([]);

    const studentList = users.filter(user => user.role === 'Student');

    const handleAddCourse = (e) => {
        e.preventDefault();
        if (newCourse.title && newCourse.price) {
            addCourse(newCourse);
            setNewCourse({ title: '', price: '', videoUrl: '', description: '' });
            setShowAddForm(false);
        }
    };

    const handleDeleteCourse = (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            deleteCourse(id);
        }
    };

    const handleAssignCourses = () => {
        assignCoursesToUsers(selectedStudents, selectedCoursesForAssign);
        setShowAssignModal(false);
        setSelectedStudents([]);
        setSelectedCoursesForAssign([]);
        alert('Courses successfully assigned!');
    };

    const toggleStudentSelection = (studentId) => {
        setSelectedStudents(prev =>
            prev.includes(studentId)
                ? prev.filter(id => id !== studentId)
                : [...prev, studentId]
        );
    };

    const toggleCourseSelection = (courseId) => {
        setSelectedCoursesForAssign(prev =>
            prev.includes(courseId)
                ? prev.filter(id => id !== courseId)
                : [...prev, courseId]
        );
    };

    // Auto-open add form if navigated from dashboard quick action
    useEffect(() => {
        if (searchParams.get('action') === 'add') {
            setShowAddForm(true);
            setSearchParams({});
        }
    }, [searchParams, setSearchParams]);

    const filteredCourses = courses.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredStudents = studentList.filter(student =>
        student.name.toLowerCase().includes(studentSearchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(studentSearchQuery.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Manage Courses</h1>
                <p className="text-[var(--text-muted)]">Create and oversee your academy curriculum.</p>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
                <Button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="bg-[var(--primary)] text-[var(--bg-dark)] hover:bg-[var(--primary-hover)] font-bold"
                >
                    <Plus size={18} className="mr-2" />
                    {showAddForm ? 'Cancel' : 'Add New Course'}
                </Button>
                <Button
                    onClick={() => setShowAssignModal(true)}
                    variant="secondary"
                    className="border border-[var(--border-color)]"
                >
                    <UsersIcon size={18} className="mr-2" />
                    Assign Courses
                </Button>
            </div>

            {/* Add Course Form */}
            {showAddForm && (
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-8">
                    <h3 className="text-xl font-bold mb-6">Add New Course</h3>
                    <form onSubmit={handleAddCourse} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Course Title"
                                placeholder="e.g. Master Fibonacci Trading"
                                value={newCourse.title}
                                onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                                required
                            />
                            <Input
                                label="Price (USD)"
                                type="number"
                                placeholder="299.00"
                                value={newCourse.price}
                                onChange={(e) => setNewCourse({ ...newCourse, price: e.target.value })}
                                required
                            />
                        </div>
                        <Input
                            label="Video URL (Vimeo/YouTube)"
                            placeholder="https://vimeo.com/..."
                            value={newCourse.videoUrl}
                            onChange={(e) => setNewCourse({ ...newCourse, videoUrl: e.target.value })}
                        />
                        <div>
                            <label className="block text-sm font-medium mb-2">Course Description</label>
                            <textarea
                                className="w-full px-4 py-3 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-lg text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)] transition-colors resize-none"
                                rows="4"
                                placeholder="Provide a detailed overview of the curriculum and learning outcomes..."
                                value={newCourse.description}
                                onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                            />
                        </div>
                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                className="bg-[var(--primary)] text-[var(--bg-dark)] hover:bg-[var(--primary-hover)] font-bold"
                            >
                                Save / Publish Course
                            </Button>
                        </div>
                    </form>
                </div>
            )}

            {/* Search */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)] transition-colors"
                    />
                </div>
            </div>

            {/* Courses Table */}
            <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
                <table className="w-full">
                    <thead className="bg-[var(--bg-dark)] border-b border-[var(--border-color)]">
                        <tr>
                            <th className="text-left px-6 py-4 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Course Title</th>
                            <th className="text-left px-6 py-4 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Students Enrolled</th>
                            <th className="text-left px-6 py-4 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Date Created</th>
                            <th className="text-right px-6 py-4 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCourses.map((course) => (
                            <tr key={course.id} className="border-b border-[var(--border-color)] hover:bg-[var(--bg-dark)] transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-lg ${course.color} flex items-center justify-center text-white font-bold`}>
                                            {course.title.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-medium">{course.title}</p>
                                            <p className="text-sm text-[var(--primary)]">${course.price.toFixed(2)}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-[var(--primary)] font-mono font-bold">
                                        {users.filter(u => u.assignedCourses?.includes(course.id)).length}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    {course.date}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-2 hover:bg-[var(--bg-input)] rounded-lg transition-colors text-[var(--text-muted)] hover:text-[var(--text-main)]">
                                            <Edit size={18} />
                                        </button>
                                        <button
                                            onClick={() => {
                                                setSelectedCoursesForAssign([course.id]);
                                                setShowAssignModal(true);
                                            }}
                                            className="p-2 hover:bg-[var(--bg-input)] rounded-lg transition-colors text-[var(--text-muted)] hover:text-[var(--text-main)]"
                                        >
                                            <UsersIcon size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteCourse(course.id)}
                                            className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-[var(--text-muted)] hover:text-[var(--danger)]"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Assign Courses Modal */}
            {showAssignModal && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-[var(--border-color)] flex items-center justify-between sticky top-0 bg-[var(--bg-card)] z-10">
                            <div>
                                <h3 className="text-xl font-bold">Assign Courses</h3>
                                <p className="text-sm text-[var(--text-muted)]">Grant access to educational materials for academy members.</p>
                            </div>
                            <button onClick={() => setShowAssignModal(false)} className="p-2 hover:bg-[var(--bg-input)] rounded-lg transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Select Students */}
                            <div>
                                <label className="block text-sm font-semibold mb-3">Select Students</label>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {selectedStudents.map(studentId => {
                                        const student = studentList.find(s => s.id === studentId);
                                        return (
                                            <div key={studentId} className="flex items-center gap-2 px-3 py-1 bg-[var(--primary)]/20 border border-[var(--primary)] rounded-full text-sm">
                                                <span>{student?.name}</span>
                                                <button onClick={() => toggleStudentSelection(studentId)}>
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search by name or email..."
                                    className="w-full px-4 py-2 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-lg text-sm focus:outline-none focus:border-[var(--primary)]"
                                    value={studentSearchQuery}
                                    onChange={(e) => setStudentSearchQuery(e.target.value)}
                                />
                                <div className="mt-3 space-y-2 max-h-40 overflow-y-auto">
                                    {filteredStudents.map(student => (
                                        <div
                                            key={student.id}
                                            onClick={() => toggleStudentSelection(student.id)}
                                            className={`p-3 rounded-lg border cursor-pointer transition-colors ${selectedStudents.includes(student.id)
                                                ? 'bg-[var(--primary)]/10 border-[var(--primary)]'
                                                : 'bg-[var(--bg-dark)] border-[var(--border-color)] hover:border-[var(--primary)]/50'
                                                }`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <img src={student.avatar} alt="" className="w-8 h-8 rounded-full" />
                                                    <div>
                                                        <p className="font-medium text-sm">{student.name}</p>
                                                        <p className="text-xs text-[var(--text-muted)]">{student.email}</p>
                                                    </div>
                                                </div>
                                                {selectedStudents.includes(student.id) && (
                                                    <Check size={18} className="text-[var(--primary)]" />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Available Courses */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <label className="block text-sm font-semibold">Available Courses</label>
                                    <button
                                        onClick={() => setSelectedCoursesForAssign(courses.map(c => c.id))}
                                        className="text-xs text-[var(--primary)] hover:underline"
                                    >
                                        Select All
                                    </button>
                                </div>
                                <div className="space-y-2 max-h-60 overflow-y-auto">
                                    {courses.map(course => (
                                        <div
                                            key={course.id}
                                            onClick={() => toggleCourseSelection(course.id)}
                                            className={`p-3 rounded-lg border cursor-pointer transition-colors ${selectedCoursesForAssign.includes(course.id)
                                                ? 'bg-[var(--primary)]/10 border-[var(--primary)]'
                                                : 'bg-[var(--bg-dark)] border-[var(--border-color)] hover:border-[var(--primary)]/50'
                                                }`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-lg ${course.color} flex items-center justify-center text-white font-bold text-sm`}>
                                                        {course.title.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-sm">{course.title}</p>
                                                    </div>
                                                </div>
                                                {selectedCoursesForAssign.includes(course.id) && (
                                                    <Check size={18} className="text-[var(--primary)]" />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-[var(--border-color)] flex items-center justify-end gap-3 sticky bottom-0 bg-[var(--bg-card)]">
                            <Button variant="ghost" onClick={() => setShowAssignModal(false)}>Cancel</Button>
                            <Button
                                onClick={handleAssignCourses}
                                disabled={selectedStudents.length === 0 || selectedCoursesForAssign.length === 0}
                                className="bg-[var(--primary)] text-[var(--bg-dark)] hover:bg-[var(--primary-hover)] font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Assign and Notify
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageCourses;
