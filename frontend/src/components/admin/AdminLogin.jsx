import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogIn, Lock, Mail, AlertCircle } from 'lucide-react';

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, admin } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    // Check for existing token
    const token = localStorage.getItem('authToken');
    console.log('AdminLogin - checking existing auth, token:', token ? 'Present' : 'Missing');
    console.log('AdminLogin - admin state:', admin);
    
    if (admin) {
      console.log('Already authenticated, redirecting to dashboard');
      navigate('/admin/dashboard');
    }
  }, [admin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      console.log('Attempting login with:', formData.email);
      const response = await login(formData.email, formData.password);
      console.log('Login successful:', response);
      
      // Store token directly in localStorage if present
      if (response.token) {
        localStorage.setItem('authToken', response.token);
        console.log('Token stored successfully');
      }
      
      // Check if token was stored
      const storedToken = localStorage.getItem('authToken');
      console.log('Token after login:', storedToken ? 'Stored successfully' : 'Not found');
      
      // Redirect will happen via useEffect when admin state changes
    } catch (error) {
      console.error('Login failed:', error);
      setError(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Effects */}
      <div
        className="position-absolute w-100 h-100"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)
          `,
        }}
      ></div>

      <div className="container" style={{ maxWidth: '480px', position: 'relative', zIndex: 1 }}>
        <div
          className="card border-0 shadow-lg"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(15px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div className="card-body p-5">
            {/* Header */}
            <div className="text-center mb-5">
              <div
                className="d-inline-flex align-items-center justify-content-center mb-4"
                style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                  borderRadius: '20px',
                }}
              >
                <Lock size={40} color="white" />
              </div>
              <h2 className="fw-bold text-white mb-2">Admin Dashboard</h2>
              <p className="text-light opacity-75">Sign in to manage deals and orders.</p>
            </div>

            {/* Error Alert */}
            {error && (
              <div
                className="alert d-flex align-items-center mb-4"
                style={{
                  background: 'rgba(255, 71, 87, 0.1)',
                  border: '1px solid rgba(255, 71, 87, 0.2)',
                  borderRadius: '12px',
                  color: '#ff4757',
                }}
              >
                <AlertCircle size={20} className="me-3" style={{ flexShrink: 0 }} />
                <span>{error}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label text-white fw-semibold mb-2">
                  <Mail size={16} className="me-2" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '2px solid rgba(248, 185, 52, 0.2)',
                    borderRadius: '12px',
                    color: '#fff',
                    padding: '16px 20px',
                    fontSize: '15px',
                    transition: 'all 0.3s ease',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#F8B952';
                    e.target.style.background = 'rgba(248, 185, 52, 0.08)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(248, 185, 52, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(248, 185, 52, 0.2)';
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div className="mb-4">
                <label className="form-label text-white fw-semibold mb-2">
                  <Lock size={16} className="me-2" />
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '2px solid rgba(248, 185, 52, 0.2)',
                    borderRadius: '12px',
                    color: '#fff',
                    padding: '16px 20px',
                    fontSize: '15px',
                    transition: 'all 0.3s ease',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#F8B952';
                    e.target.style.background = 'rgba(248, 185, 52, 0.08)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(248, 185, 52, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(248, 185, 52, 0.2)';
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-lg w-100 py-3 fw-semibold"
                style={{
                  background: loading
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                  border: 'none',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '16px',
                  transition: 'all 0.3s ease',
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(79, 172, 254, 0.3)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }
                }}
              >
                {loading ? (
                  <div className="d-flex align-items-center justify-content-center">
                    <div
                      className="spinner-border spinner-border-sm me-2"
                      style={{ width: '16px', height: '16px' }}
                    ></div>
                    Signing in...
                  </div>
                ) : (
                  <div className="d-flex align-items-center justify-content-center">
                    <LogIn size={18} className="me-2" />
                    Sign In
                  </div>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="text-center mt-4">
              <small style={{ color: '#848E9C' }}>
                🔒 Secure admin access • Flash Management
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
