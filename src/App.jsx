import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import EventDetails from './pages/EventDetails';
import MyBookings from './pages/MyBookings';
import CreateEvent from './pages/CreateEvent';
import MyEvents from './pages/MyEvents';
import AdminDashboard from './pages/AdminDashboard';
import UsersManagement from './pages/admin/UsersManagement';
import OrganizersManagement from './pages/admin/OrganizersManagement';
import EventsManagement from './pages/admin/EventsManagement';
import BookingsManagement from './pages/admin/BookingsManagement';
import AnalyticsDashboard from './pages/admin/AnalyticsDashboard';
import SystemSettings from './pages/admin/SystemSettings';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import NotFound from './pages/NotFound';
import './index.css';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;

  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1e293b',
              color: '#f8fafc',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
            },
          }}
        />

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/about" element={<MainLayout><About /></MainLayout>} />
          <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
          <Route path="/services" element={<MainLayout><Services /></MainLayout>} />
          <Route path="/gallery" element={<MainLayout><Gallery /></MainLayout>} />
          <Route path="/login" element={<MainLayout><Login /></MainLayout>} />
          <Route path="/register" element={<MainLayout><Register /></MainLayout>} />
          <Route path="/events/:id" element={<MainLayout><EventDetails /></MainLayout>} />

          {/* Authenticated Routes */}
          <Route
            path="/bookings"
            element={
              <MainLayout>
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              </MainLayout>
            }
          />

          {/* Organizer Routes */}
          <Route
            path="/create-event"
            element={
              <MainLayout>
                <ProtectedRoute allowedRoles={['ORGANIZER', 'ADMIN']}>
                  <CreateEvent />
                </ProtectedRoute>
              </MainLayout>
            }
          />
          <Route
            path="/my-events"
            element={
              <MainLayout>
                <ProtectedRoute allowedRoles={['ORGANIZER', 'ADMIN']}>
                  <MyEvents />
                </ProtectedRoute>
              </MainLayout>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <UsersManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/organizers"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <OrganizersManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/events"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <EventsManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <BookingsManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/analytics"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AnalyticsDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <SystemSettings />
              </ProtectedRoute>
            }
          />
          
          <Route path="*" element={<MainLayout><NotFound /></MainLayout>} />
        </Routes>

      </Router>
    </AuthProvider>
  );
};


export default App;
