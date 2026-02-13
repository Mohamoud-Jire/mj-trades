import React, { useState } from 'react';
import { Search, Edit2, Trash2, Filter, UserPlus } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { useUsers } from '../../context/UserContext';
import { useCourses } from '../../context/CourseContext';

const UserManagement = () => {
    const { users, deleteUser } = useUsers();
    const { courses } = useCourses();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            deleteUser(id);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">User Management</h1>
                    <p className="text-[var(--text-muted)]">Manage student accounts and permissions.</p>
                </div>
                <Button className="shrink-0 bg-[var(--primary)] text-[var(--bg-dark)] hover:bg-[var(--primary-hover)] font-bold">
                    <UserPlus size={18} className="mr-2" />
                    Add New User
                </Button>
            </div>

            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-[var(--border-color)] flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="w-full sm:w-72">
                        <Input
                            placeholder="Search users..."
                            icon={Search}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="h-10"
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <Button variant="outline" size="sm" className="flex items-center gap-2">
                            <Filter size={14} /> Filter
                        </Button>
                        <Button variant="outline" size="sm">
                            Export CSV
                        </Button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-[var(--text-muted)] uppercase bg-[var(--bg-dark)]/50 border-b border-[var(--border-color)]">
                            <tr>
                                <th className="px-6 py-3 font-medium">User</th>
                                <th className="px-6 py-3 font-medium">Username</th>
                                <th className="px-6 py-3 font-medium">Role</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium">Joined</th>
                                <th className="px-6 py-3 font-medium">Courses</th>
                                <th className="px-6 py-3 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-color)]">
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-[var(--bg-dark)]/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full overflow-hidden bg-[var(--bg-dark)] border border-[var(--border-color)]">
                                                <img
                                                    src={user.avatar}
                                                    alt={user.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                            <div>
                                                <div className="font-medium">{user.name}</div>
                                                <div className="text-xs text-[var(--text-muted)]">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-mono text-sm text-[var(--primary)]">@{user.username}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'Admin'
                                                ? 'bg-purple-500/10 text-purple-400'
                                                : 'bg-slate-700 text-slate-300'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'Active'
                                                ? 'bg-[var(--success)]/10 text-[var(--success)]'
                                                : 'bg-slate-700 text-slate-400'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-[var(--success)]' : 'bg-slate-400'
                                                }`}></span>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-[var(--text-muted)]">{user.joinDate}</td>
                                    <td className="px-6 py-4">
                                        <span className="font-mono text-[var(--primary)]">{user.role === 'Student' ? user.assignedCourses?.length || 0 : '-'}</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-1 hover:text-[var(--primary)] transition-colors">
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(user.id)}
                                                className="p-1 hover:text-[var(--danger)] transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>Showing {filteredUsers.length} of {users.length} users</span>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled>Previous</Button>
                        <Button variant="outline" size="sm">Next</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
