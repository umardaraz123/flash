import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { admin, loading } = useAuth();

    if (loading) {
        return (
            <div 
                className="d-flex justify-content-center align-items-center" 
                style={{ height: '100vh', background: '#0c0c0c' }}
            >
                <div className="text-center">
                    <div 
                        className="spinner-border" 
                        style={{ 
                            color: '#F8B952', 
                            width: '3rem', 
                            height: '3rem' 
                        }}
                    ></div>
                    <p className="text-white mt-3">Loading...</p>
                </div>
            </div>
        );
    }

    return admin ? children : <Navigate to="/admin/login" replace />;
};

export default ProtectedRoute;
