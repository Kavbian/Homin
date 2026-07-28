import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import GameRoom from './pages/GameRoom';
import MainLayout from './components/MainLayout';
import Profile from './pages/Profile';
import CreateRoom from './pages/CreateRoom';
import Admin from './pages/Admin';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import { SocketProvider } from './contexts/SocketContext';
import { AuthProvider } from './contexts/AuthContext';

export default function App() {
    return (
        <AuthProvider>
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white p-2 z-50 text-amber-900 font-bold rounded">Skip to main content</a>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route
                        element={
                            <ProtectedRoute>
                                <SocketProvider>
                                    <MainLayout />
                                </SocketProvider>
                            </ProtectedRoute>
                        }
                    >
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="room/:roomId" element={<GameRoom />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/create-room" element={<CreateRoom />} />
                        <Route path="/admin" element={
                            <AdminRoute>
                                <Admin />
                            </AdminRoute>
                        } />
                    </Route>

                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}
