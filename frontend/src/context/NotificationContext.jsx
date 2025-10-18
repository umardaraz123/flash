import React, { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Only connect socket if user is admin (has admin token/context)
    const initSocket = () => {
      try {
        const newSocket = io('http://localhost:5001', {
          withCredentials: true,
          autoConnect: true,
          reconnection: true,
          reconnectionAttempts: 5,
          reconnectionDelay: 1000,
        });

        newSocket.on('connect', () => {
          console.log('Connected to notification server:', newSocket.id);
        });

        newSocket.on('disconnect', () => {
          console.log('Disconnected from notification server');
        });

        newSocket.on('connect_error', (error) => {
          console.error('Socket connection error:', error);
        });

        // Listen for new deal notifications
        newSocket.on('new_deal', (deal) => {
          const notification = {
            id: `deal-${deal._id}-${Date.now()}`,
            type: 'info',
            title: 'New Face-to-Face Deal',
            message: `${deal.fullName} submitted a new deal request`,
            timestamp: new Date().toISOString(),
            read: false,
            icon: 'deal',
            data: deal
          };
          
          setNotifications(prev => [notification, ...prev.slice(0, 19)]);
          
          // Show browser notification if permission granted
          if (Notification.permission === 'granted') {
            new Notification('New Deal Request', {
              body: `${deal.fullName} submitted a new face-to-face deal`,
              icon: '/favicon.ico'
            });
          }
        });

        // Listen for new flash order notifications
        newSocket.on('new_flash_order', (order) => {
          const notification = {
            id: `order-${order._id}-${Date.now()}`,
            type: 'info',
            title: 'New Flash Order',
            message: `${order.fullName} placed a flash order for ${order.plan}`,
            timestamp: new Date().toISOString(),
            read: false,
            icon: 'order',
            data: order
          };
          
          setNotifications(prev => [notification, ...prev.slice(0, 19)]);
          
          if (Notification.permission === 'granted') {
            new Notification('New Flash Order', {
              body: `${order.fullName} placed a flash order for ${order.plan}`,
              icon: '/favicon.ico'
            });
          }
        });

        // Listen for status updates
        newSocket.on('deal_status_updated', (deal) => {
          const notification = {
            id: `deal-status-${deal._id}-${Date.now()}`,
            type: deal.status === 'approved' ? 'success' : deal.status === 'rejected' ? 'error' : 'warning',
            title: 'Deal Status Updated',
            message: `Deal for ${deal.fullName} has been ${deal.status}`,
            timestamp: new Date().toISOString(),
            read: false,
            icon: 'deal',
            data: deal
          };
          
          setNotifications(prev => [notification, ...prev.slice(0, 19)]);
        });

        newSocket.on('flash_order_status_updated', (order) => {
          const notification = {
            id: `order-status-${order._id}-${Date.now()}`,
            type: order.status === 'approved' ? 'success' : order.status === 'rejected' ? 'error' : 'warning',
            title: 'Flash Order Status Updated',
            message: `Order for ${order.fullName} has been ${order.status}`,
            timestamp: new Date().toISOString(),
            read: false,
            icon: 'order',
            data: order
          };
          
          setNotifications(prev => [notification, ...prev.slice(0, 19)]);
        });

        setSocket(newSocket);

        return newSocket;
      } catch (error) {
        console.error('Failed to initialize socket:', error);
        return null;
      }
    };

    const socket = initSocket();

    // Request notification permission
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, []);

  const addNotification = (notification) => {
    setNotifications(prev => [
      { ...notification, id: notification.id || Date.now().toString(), timestamp: new Date().toISOString() },
      ...prev.slice(0, 19)
    ]);
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const value = {
    notifications,
    setNotifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    clearNotifications,
    socket
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
