import React, { useState } from 'react';
import { Bell, X, Check, AlertCircle, Info, CheckCircle, HandHeart, Zap } from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';

const NotificationCenter = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { notifications, markAsRead, markAllAsRead } = useNotifications();

  const getNotificationIcon = (type, iconType) => {
    if (iconType === 'deal') {
      return <HandHeart size={16} style={{ color: '#4facfe' }} />;
    }
    if (iconType === 'order') {
      return <Zap size={16} style={{ color: '#F8B952' }} />;
    }
    
    switch (type) {
      case 'success':
        return <CheckCircle size={16} style={{ color: '#28A745' }} />;
      case 'warning':
        return <AlertCircle size={16} style={{ color: '#FFC107' }} />;
      case 'error':
        return <X size={16} style={{ color: '#DC3545' }} />;
      default:
        return <Info size={16} style={{ color: '#4facfe' }} />;
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const date = new Date(timestamp);
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="dropdown me-3">
      <button
        className="btn position-relative d-flex align-items-center justify-content-center"
        type="button"
        onClick={() => setShowDropdown(!showDropdown)}
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '12px',
          color: '#fff',
          width: '44px',
          height: '44px',
          position: 'relative',
          zIndex: 1000,
        }}
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
            style={{
              background: 'linear-gradient(135deg, #ff4757 0%, #ff3838 100%)',
              fontSize: '10px',
              padding: '2px 6px',
            }}
          >
            {unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div
          className="dropdown-menu dropdown-menu-end show"
          style={{
            background: 'rgba(1, 1, 1, 0.65)',
            backdropFilter: 'blur(15px)',
            border: '1px solid rgba(255, 255, 255, 0.21)',
            borderRadius: '16px',
            width: '300px',
            maxHeight: '400px',
            overflowY: 'auto',
            zIndex: 9999,
            position: 'absolute',
            marginTop: '8px',
          }}
        >
          <div className="px-3 py-2 border-bottom d-flex justify-content-between align-items-center" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
            <div>
              <h6 className="text-white mb-0">Notifications</h6>
              {unreadCount > 0 && (
                <small style={{ color: '#4facfe' }}>{unreadCount} new</small>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                className="btn btn-sm"
                onClick={markAllAsRead}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#4facfe',
                  fontSize: '12px'
                }}
              >
                Mark all read
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div className="text-center py-4">
              <Bell size={32} style={{ color: '#848E9C' }} className="mb-2" />
              <p className="text-light opacity-75 mb-0 small">No notifications yet</p>
            </div>
          ) : (
            notifications.slice(0, 8).map((notification) => (
              <div
                key={notification.id}
                className="px-3 py-3 border-bottom notification-item"
                style={{
                  borderColor: 'rgba(255, 255, 255, 0.05)',
                  background: notification.read ? 'transparent' : 'rgba(79, 172, 254, 0.05)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onClick={() => markAsRead(notification.id)}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.05)'}
                onMouseLeave={(e) => e.target.style.background = notification.read ? 'transparent' : 'rgba(79, 172, 254, 0.05)'}
              >
                <div className="d-flex align-items-start">
                  <div className="me-3 mt-1">
                    {getNotificationIcon(notification.type, notification.icon)}
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-start mb-1">
                      <p className="text-white mb-0 fw-semibold" style={{ fontSize: '13px' }}>
                        {notification.title}
                      </p>
                      {!notification.read && (
                        <div 
                          style={{
                            width: '8px',
                            height: '8px',
                            background: '#4facfe',
                            borderRadius: '50%',
                            marginTop: '2px'
                          }}
                        />
                      )}
                    </div>
                    <p className="text-light opacity-75 mb-1 small" style={{ fontSize: '12px' }}>
                      {notification.message}
                    </p>
                    <small className="text-light opacity-50" style={{ fontSize: '11px' }}>
                      {formatTimeAgo(notification.timestamp)}
                    </small>
                  </div>
                </div>
              </div>
            ))
          )}

          {notifications.length > 8 && (
            <div className="text-center py-2">
              <button
                className="btn btn-sm"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#4facfe',
                }}
              >
                View all notifications
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;
