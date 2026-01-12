
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Bible from './pages/Bible';
import Community from './pages/Community';
import Learn from './pages/Learn';
import MapPage from './pages/MapPage';
import Assistant from './pages/Assistant';
import Profile from './pages/Profile';
import Salvation from './pages/Salvation';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { SpeechProvider } from './contexts/SpeechContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  return user ? <>{children}</> : <Navigate to="/login" />;
};

export default function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <ThemeProvider>
          <LanguageProvider>
            <SpeechProvider>
              <Layout>
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
                  <Route path="/bible" element={<PrivateRoute><Bible /></PrivateRoute>} />
                  <Route path="/community" element={<PrivateRoute><Community /></PrivateRoute>} />
                  <Route path="/learn" element={<PrivateRoute><Learn /></PrivateRoute>} />
                  <Route path="/map" element={<PrivateRoute><MapPage /></PrivateRoute>} />
                  <Route path="/assistant" element={<PrivateRoute><Assistant /></PrivateRoute>} />
                  <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
                  <Route path="/the-way" element={<PrivateRoute><Salvation /></PrivateRoute>} />
                </Routes>
              </Layout>
            </SpeechProvider>
          </LanguageProvider>
        </ThemeProvider>
      </AuthProvider>
    </HashRouter>
  );
}
