import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Layout components
import Topbar from './components/layout/Topbar';
import Sidebar from './components/layout/Sidebar';

// Auth pages
import Landing from './pages/Landing';
import AdminLogin from './pages/auth/AdminLogin';
import StudentLogin from './pages/auth/StudentLogin';
import RoleTokens from './pages/auth/RoleTokens';

// Dashboard pages
import ChairpersonDashboard from './pages/dashboards/ChairpersonDashboard';
import TreasurerDashboard from './pages/dashboards/TreasurerDashboard';
import FacultyDashboard from './pages/dashboards/FacultyDashboard';
import CoordinatorDashboard from './pages/dashboards/CoordinatorDashboard';
import StudentDashboard from './pages/dashboards/StudentDashboard';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Protected Route wrapper
function ProtectedRoute({ children, requireAdmin = false }) {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/student/dashboard" replace />;
  }

  return children;
}

// Layout wrapper for admin pages
function AdminLayout({ children, role }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications] = useState([]);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        role={role} 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar 
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)} 
          notifications={notifications}
        />
        <main className="flex-1 overflow-y-auto bg-bg-primary">
          {children}
        </main>
      </div>
    </div>
  );
}

// Layout wrapper for student pages
function StudentLayout({ children }) {
  const [notifications] = useState([]);

  return (
    <div className="flex h-screen overflow-hidden flex-col">
      <Topbar notifications={notifications} />
      <main className="flex-1 overflow-y-auto bg-bg-primary">
        {children}
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/student/login" element={<StudentLogin />} />

          {/* Admin role selection */}
          <Route
            path="/admin/roles"
            element={
              <ProtectedRoute requireAdmin>
                <RoleTokens />
              </ProtectedRoute>
            }
          />

          {/* Admin dashboards */}
          <Route
            path="/admin/dashboard/chairperson"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayout role="chairperson">
                  <ChairpersonDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dashboard/treasurer"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayout role="treasurer">
                  <TreasurerDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dashboard/faculty"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayout role="faculty">
                  <FacultyDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dashboard/coordinator"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayout role="coordinator">
                  <CoordinatorDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          {/* Student dashboard */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute>
                <StudentLayout>
                  <StudentDashboard />
                </StudentLayout>
              </ProtectedRoute>
            }
          />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
