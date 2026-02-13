import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { AuthProvider } from './context/AuthContext';
import { CourseProvider } from './context/CourseContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/student/Dashboard';
import CoursePlayer from './pages/student/CoursePlayer';
import MyCourses from './pages/student/MyCourses';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import ManageCourses from './pages/admin/ManageCourses';
import Layout from './components/Layout';


const Mentorship = () => (
  <div className="p-8">
    <h1 className="text-2xl font-bold mb-4">Mentorship Program</h1>
    <p className="text-[var(--text-muted)]">Schedule one-on-one sessions here.</p>
  </div>
);

function App() {
  return (
    <UserProvider>
      <CourseProvider>
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Student Routes */}
              <Route path="/" element={<Layout type="student" />}>
                <Route index element={<Dashboard />} />
                <Route path="courses" element={<MyCourses />} />
                <Route path="courses/:courseId" element={<CoursePlayer />} />
                <Route path="mentorship" element={<Mentorship />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={<Layout type="admin" />}>
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<UserManagement />} />
                <Route path="courses" element={<ManageCourses />} />
              </Route>

              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </Router>
        </AuthProvider>
      </CourseProvider>
    </UserProvider>
  );
}

export default App;
