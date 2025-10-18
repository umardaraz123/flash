import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  HandHeart, 
  Zap, 
  LogOut, 
  Bell, 
  Search,
  Filter,
  Download,
  Eye,
  Trash2,
  Plus,
  Calendar,
  DollarSign,
  TrendingUp,
  Users,
  ChevronDown
} from 'lucide-react';
import DealsTable from './DealsTable';
import FlashOrdersTable from './FlashOrdersTable';
import AdminStats from './AdminStats';
import NotificationCenter from './NotificationCenter';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const { admin, logout } = useAuth();

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'deals', label: 'Face-to-Face Deals', icon: HandHeart },
    { id: 'flash-orders', label: 'Flash Orders', icon: Zap },
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showProfileDropdown && !event.target.closest('.position-relative')) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileDropdown]);

  return (
    <div
      className="min-vh-100"
      style={{
        background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 100%)',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Top Navigation */}
      <nav
        className="navbar navbar-expand-lg sticky-top"
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(15px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div className="container-fluid px-4">
          <div className="navbar-brand d-flex align-items-center">
            <div
              className="d-inline-flex align-items-center justify-content-center me-3"
              style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                borderRadius: '12px',
              }}
            >
              <LayoutDashboard size={20} color="white" />
            </div>
            <span
              className="fw-bold fs-4 text-white"
              style={{
                background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Flash Admin
            </span>
          </div>

          <div className="d-flex align-items-center">
            {/* Search Bar */}
            <div className="position-relative me-3 d-none d-lg-block" style={{ width: '300px' }}>
              <Search
                size={16}
                className="position-absolute top-50 start-0 translate-middle-y ms-3"
                style={{ color: '#848E9C' }}
              />
              <input
                type="text"
                className="form-control ps-5"
                placeholder="Search deals, orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: '#fff',
                  padding: '12px 16px 12px 48px',
                }}
              />
            </div>

            {/* Notifications */}
            <NotificationCenter />

            {/* Admin Profile */}
            <div className="position-relative">
              <button
                className="btn d-flex align-items-center"
                type="button"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: '#fff',
                  padding: '8px 16px',
                }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-2"
                  style={{
                    width: '32px',
                    height: '32px',
                    background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                  }}
                >
                  <span className="fw-bold text-dark">
                    {admin?.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="me-2">{admin?.email}</span>
                <ChevronDown size={16} />
              </button>
              
              {showProfileDropdown && (
                <div 
                  className="position-absolute top-100 end-0 mt-2"
                  style={{
                    background: 'rgba(16, 16, 16, 0.95)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    minWidth: '200px',
                    zIndex: 1000
                  }}
                >
                  <button 
                    className="btn w-100 text-start d-flex align-items-center gap-2 p-3"
                    onClick={handleLogout}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#fff',
                      borderRadius: '12px'
                    }}
                    onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                    onMouseLeave={(e) => e.target.style.background = 'transparent'}
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="container-fluid">
        <div className="row">
          {/* Sidebar */}
          <div className="col-xl-2 col-lg-3 col-md-4 p-0 d-none d-md-block">
            <div
              className="vh-100 position-sticky top-0 pt-4"
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                borderRight: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <div className="px-3">
                {navigationItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <button
                      key={item.id}
                      className="btn w-100 text-start mb-2 d-flex align-items-center"
                      onClick={() => setActiveTab(item.id)}
                      style={{
                        background: activeTab === item.id
                          ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                          : 'transparent',
                        border: 'none',
                        borderRadius: '12px',
                        color: activeTab === item.id ? 'white' : '#B7BDC6',
                        padding: '12px 16px',
                        transition: 'all 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        if (activeTab !== item.id) {
                          e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                          e.target.style.color = '#fff';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (activeTab !== item.id) {
                          e.target.style.background = 'transparent';
                          e.target.style.color = '#B7BDC6';
                        }
                      }}
                    >
                      <IconComponent size={18} className="me-3" />
                      <span className="d-none d-lg-inline">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="d-md-none">
            <div 
              className="d-flex justify-content-around py-3"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 1000
              }}
            >
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    className="btn d-flex flex-column align-items-center"
                    onClick={() => setActiveTab(item.id)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: activeTab === item.id ? '#4facfe' : '#B7BDC6',
                      fontSize: '12px',
                      padding: '8px'
                    }}
                  >
                    <IconComponent size={20} className="mb-1" />
                    <span style={{ fontSize: '10px' }}>
                      {item.label.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Content */}
          <div className="col-xl-10 col-lg-9 col-md-8 col-12">
            <div className="p-3 p-md-4" style={{ paddingBottom: '80px' }}>
              {activeTab === 'dashboard' && (
                <AdminStats 
                  setActiveTab={setActiveTab}
                />
              )}
              {activeTab === 'deals' && (
                <DealsTable 
                  searchTerm={searchTerm}
                />
              )}
              {activeTab === 'flash-orders' && (
                <FlashOrdersTable 
                  searchTerm={searchTerm}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
