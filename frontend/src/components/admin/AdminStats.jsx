import React, { useState, useEffect } from 'react';
import { dealService, flashOrderService } from '../../services/api';
import { useNotifications } from '../../context/NotificationContext';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Calendar,
  HandHeart,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Activity
} from 'lucide-react';

const AdminStats = ({ setActiveTab }) => {
  const [stats, setStats] = useState({
    totalDeals: 0,
    totalOrders: 0,
    pendingDeals: 0,
    pendingOrders: 0,
    completedDeals: 0,
    completedOrders: 0,
    approvedDeals: 0,
    approvedOrders: 0,
    rejectedDeals: 0,
    rejectedOrders: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const [dealsResponse, ordersResponse] = await Promise.all([
        dealService.getAllDeals(),
        flashOrderService.getAllFlashOrders()
      ]);

      const deals = dealsResponse || [];
      const orders = ordersResponse || [];

      // Calculate stats from real data
      const newStats = {
        totalDeals: deals.length,
        totalOrders: orders.length,
        pendingDeals: deals.filter(deal => deal.status === 'pending').length,
        pendingOrders: orders.filter(order => order.status === 'pending').length,
        approvedDeals: deals.filter(deal => deal.status === 'approved').length,
        approvedOrders: orders.filter(order => order.status === 'approved').length,
        rejectedDeals: deals.filter(deal => deal.status === 'rejected').length,
        rejectedOrders: orders.filter(order => order.status === 'rejected').length
      };

      setStats(newStats);

      // Generate recent activity from actual data
      const activity = [];
      
      // Add recent deals
      deals.slice(0, 3).forEach(deal => {
        activity.push({
          id: `deal-${deal._id}`,
          type: 'deal',
          message: `Face-to-face deal from ${deal.fullName}`,
          timestamp: formatTimeAgo(deal.createdAt),
          status: deal.status || 'pending'
        });
      });

      // Add recent orders
      orders.slice(0, 3).forEach(order => {
        activity.push({
          id: `order-${order._id}`,
          type: 'order',
          message: `Flash order from ${order.fullName} - ${order.plan}`,
          timestamp: formatTimeAgo(order.createdAt),
          status: order.status || 'pending'
        });
      });

      // Sort by timestamp and take latest 6
      activity.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      setRecentActivity(activity.slice(0, 6));

    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-white fw-bold mb-1">Dashboard Overview</h2>
        <p className="text-light opacity-75 mb-0">
          Monitor your Flash business performance and activities
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="row mb-5">
        <div className="col-lg-3 col-md-6 mb-4">
          <div
            className="card border-0 h-100"
            style={{
              background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              border: '1px solid rgba(79, 172, 254, 0.2)',
            }}
          >
            <div className="card-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(79, 172, 254, 0.2)',
                    borderRadius: '12px',
                  }}
                >
                  <HandHeart size={24} style={{ color: '#4facfe' }} />
                </div>
                <span
                  className="badge d-flex align-items-center"
                  style={{
                    background: 'rgba(40, 167, 69, 0.1)',
                    color: '#28A745',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '11px',
                  }}
                >
                  <ArrowUpRight size={12} className="me-1" />
                  +12%
                </span>
              </div>
              <h3 className="text-white fw-bold mb-1">{stats.totalDeals}</h3>
              <p className="text-light opacity-75 mb-0 small">Total Face-to-Face Deals</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div
            className="card border-0 h-100"
            style={{
              background: 'linear-gradient(135deg, rgba(248, 185, 52, 0.1) 0%, rgba(252, 212, 52, 0.1) 100%)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              border: '1px solid rgba(248, 185, 52, 0.2)',
            }}
          >
            <div className="card-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(248, 185, 52, 0.2)',
                    borderRadius: '12px',
                  }}
                >
                  <Zap size={24} style={{ color: '#F8B952' }} />
                </div>
                <span
                  className="badge d-flex align-items-center"
                  style={{
                    background: 'rgba(40, 167, 69, 0.1)',
                    color: '#28A745',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '11px',
                  }}
                >
                  <ArrowUpRight size={12} className="me-1" />
                  +18%
                </span>
              </div>
              <h3 className="text-white fw-bold mb-1">{stats.totalOrders}</h3>
              <p className="text-light opacity-75 mb-0 small">Total Flash Orders</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div
            className="card border-0 h-100"
            style={{
              background: 'linear-gradient(135deg, rgba(40, 167, 69, 0.1) 0%, rgba(56, 193, 114, 0.1) 100%)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              border: '1px solid rgba(40, 167, 69, 0.2)',
            }}
          >
            <div className="card-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(40, 167, 69, 0.2)',
                    borderRadius: '12px',
                  }}
                >
                  <DollarSign size={24} style={{ color: '#28A745' }} />
                </div>
                <span
                  className="badge d-flex align-items-center"
                  style={{
                    background: 'rgba(40, 167, 69, 0.1)',
                    color: '#28A745',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '11px',
                  }}
                >
                  <ArrowUpRight size={12} className="me-1" />
                  +23%
                </span>
              </div>
              <h3 className="text-white fw-bold mb-1">{stats.totalRevenue}</h3>
              <p className="text-light opacity-75 mb-0 small">Total Revenue</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div
            className="card border-0 h-100"
            style={{
              background: 'linear-gradient(135deg, rgba(138, 43, 226, 0.1) 0%, rgba(186, 85, 211, 0.1) 100%)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              border: '1px solid rgba(138, 43, 226, 0.2)',
            }}
          >
            <div className="card-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(138, 43, 226, 0.2)',
                    borderRadius: '12px',
                  }}
                >
                  <TrendingUp size={24} style={{ color: '#8A2BE2' }} />
                </div>
                <span
                  className="badge d-flex align-items-center"
                  style={{
                    background: 'rgba(40, 167, 69, 0.1)',
                    color: '#28A745',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '11px',
                  }}
                >
                  <ArrowUpRight size={12} className="me-1" />
                  {stats.monthlyGrowth}
                </span>
              </div>
              <h3 className="text-white fw-bold mb-1">Growth</h3>
              <p className="text-light opacity-75 mb-0 small">Monthly Growth Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="row">
        {/* Quick Actions */}
        <div className="col-lg-4 mb-4">
          <div
            className="card border-0 h-100"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div className="card-body p-4">
              <h5 className="text-white fw-bold mb-4">Quick Actions</h5>
              
              <button
                className="btn w-100 mb-3 d-flex align-items-center justify-content-between"
                onClick={() => setActiveTab('deals')}
                style={{
                  background: 'rgba(79, 172, 254, 0.1)',
                  border: '1px solid rgba(79, 172, 254, 0.2)',
                  borderRadius: '12px',
                  color: '#4facfe',
                  padding: '12px 16px',
                }}
              >
                <div className="d-flex align-items-center">
                  <HandHeart size={18} className="me-3" />
                  <span>View Face-to-Face Deals</span>
                </div>
                <span
                  className="badge"
                  style={{
                    background: 'rgba(255, 193, 7, 0.2)',
                    color: '#FFC107',
                    borderRadius: '12px',
                  }}
                >
                  {stats.pendingDeals}
                </span>
              </button>

              <button
                className="btn w-100 mb-3 d-flex align-items-center justify-content-between"
                onClick={() => setActiveTab('flash-orders')}
                style={{
                  background: 'rgba(248, 185, 52, 0.1)',
                  border: '1px solid rgba(248, 185, 52, 0.2)',
                  borderRadius: '12px',
                  color: '#F8B952',
                  padding: '12px 16px',
                }}
              >
                <div className="d-flex align-items-center">
                  <Zap size={18} className="me-3" />
                  <span>View Flash Orders</span>
                </div>
                <span
                  className="badge"
                  style={{
                    background: 'rgba(255, 193, 7, 0.2)',
                    color: '#FFC107',
                    borderRadius: '12px',
                  }}
                >
                  {stats.pendingOrders}
                </span>
              </button>

              <div className="row mt-4">
                <div className="col-6">
                  <div
                    className="text-center p-3"
                    style={{
                      background: 'rgba(40, 167, 69, 0.1)',
                      borderRadius: '12px',
                      border: '1px solid rgba(40, 167, 69, 0.2)',
                    }}
                  >
                    <h6 className="text-white fw-bold mb-1">{stats.completedDeals}</h6>
                    <small style={{ color: '#28A745' }}>Completed Deals</small>
                  </div>
                </div>
                <div className="col-6">
                  <div
                    className="text-center p-3"
                    style={{
                      background: 'rgba(40, 167, 69, 0.1)',
                      borderRadius: '12px',
                      border: '1px solid rgba(40, 167, 69, 0.2)',
                    }}
                  >
                    <h6 className="text-white fw-bold mb-1">{stats.completedOrders}</h6>
                    <small style={{ color: '#28A745' }}>Completed Orders</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="col-lg-8 mb-4">
          <div
            className="card border-0 h-100"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div className="card-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h5 className="text-white fw-bold mb-0">Recent Activity</h5>
                <Activity size={20} style={{ color: '#4facfe' }} />
              </div>

              <div className="activity-feed">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="d-flex align-items-start mb-4 pb-4"
                    style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}
                  >
                    <div
                      className="d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                      style={{
                        width: '40px',
                        height: '40px',
                        background: activity.type === 'deal' 
                          ? 'rgba(79, 172, 254, 0.1)' 
                          : 'rgba(248, 185, 52, 0.1)',
                        borderRadius: '12px',
                        border: activity.type === 'deal'
                          ? '1px solid rgba(79, 172, 254, 0.2)'
                          : '1px solid rgba(248, 185, 52, 0.2)',
                      }}
                    >
                      {activity.type === 'deal' ? (
                        <HandHeart size={18} style={{ color: '#4facfe' }} />
                      ) : (
                        <Zap size={18} style={{ color: '#F8B952' }} />
                      )}
                    </div>
                    <div className="flex-grow-1">
                      <p className="text-white mb-1">{activity.message}</p>
                      <div className="d-flex align-items-center">
                        <small className="text-light opacity-75 me-3">
                          {activity.timestamp}
                        </small>
                        <span
                          className="badge"
                          style={{
                            background: activity.status === 'pending' 
                              ? 'rgba(255, 193, 7, 0.1)' 
                              : activity.status === 'completed' || activity.status === 'approved'
                              ? 'rgba(40, 167, 69, 0.1)'
                              : 'rgba(220, 53, 69, 0.1)',
                            color: activity.status === 'pending' 
                              ? '#FFC107' 
                              : activity.status === 'completed' || activity.status === 'approved'
                              ? '#28A745'
                              : '#DC3545',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '11px',
                          }}
                        >
                          {activity.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminStats;
