import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login.jsx';
import Dashboard from './components/Dashboard.jsx';
import Layout from './components/Layout.jsx';
import Requests from './components/Requests.jsx';
import Inventory from './components/Inventory.jsx';
import Settings from './components/Settings.jsx';
import Notifications from './components/Notifications.jsx';
import Analytics from './components/Analytics.jsx';
import ResetPassword from './components/ResetPassword.jsx';
import UserManagement from './components/UserManagement.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <AuthProvider>
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        
        {/* Protected Routes */}
        <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="requests" element={<Requests />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="users" element={<UserManagement />} />
        </Route>
      </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;
