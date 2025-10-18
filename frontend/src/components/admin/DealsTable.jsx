import React, { useState, useEffect } from 'react';
import { dealService } from '../../services/api';
import { Eye, Trash2, Download, Search, Filter, Calendar, User, Wallet, FileImage, Check, X, Clock } from 'lucide-react';

const DealsTable = () => {
    const [deals, setDeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedDeal, setSelectedDeal] = useState(null);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        loadDeals();
    }, []);

    const loadDeals = async () => {
        try {
            setLoading(true);
            const response = await dealService.getAllDeals();
            setDeals(response || []); // Backend returns array directly, not nested under 'deals'
        } catch (error) {
            console.error('Error loading deals:', error);
            setError('Failed to load deals');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (dealId) => {
        if (window.confirm('Are you sure you want to delete this deal?')) {
            try {
                await dealService.deleteDeal(dealId);
                setDeals(deals.filter(deal => deal._id !== dealId));
            } catch (error) {
                console.error('Error deleting deal:', error);
                alert('Failed to delete deal');
            }
        }
    };

    const handleViewDetails = (deal) => {
        setSelectedDeal(deal);
        setShowModal(true);
    };

    const handleStatusUpdate = async (dealId, newStatus) => {
        try {
            const response = await dealService.updateDeal(dealId, { status: newStatus });
            
            // Update the local state
            setDeals(deals.map(deal => 
                deal._id === dealId 
                    ? { ...deal, status: newStatus }
                    : deal
            ));

            // Update selected deal if it's the same one
            if (selectedDeal && selectedDeal._id === dealId) {
                setSelectedDeal({ ...selectedDeal, status: newStatus });
            }

            alert(`Deal status updated to ${newStatus} successfully!`);
        } catch (error) {
            console.error('Error updating deal status:', error);
            alert('Failed to update deal status');
        }
    };

    const getStatusBadge = (status = 'pending') => {
        const statusConfig = {
            pending: { bg: 'rgba(255, 193, 7, 0.1)', color: '#ffc107', border: 'rgba(255, 193, 7, 0.3)' },
            approved: { bg: 'rgba(25, 135, 84, 0.1)', color: '#198754', border: 'rgba(25, 135, 84, 0.3)' },
            rejected: { bg: 'rgba(220, 53, 69, 0.1)', color: '#dc3545', border: 'rgba(220, 53, 69, 0.3)' }
        };

        const config = statusConfig[status.toLowerCase()] || statusConfig.pending;

        return (
            <span 
                className="badge px-3 py-2"
                style={{
                    background: config.bg,
                    color: config.color,
                    border: `1px solid ${config.border}`,
                    borderRadius: '8px',
                    textTransform: 'capitalize'
                }}
            >
                {status}
            </span>
        );
    };

    const filteredDeals = deals.filter(deal => {
        const matchesSearch = 
            deal.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            deal.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            deal.walletAddress?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = statusFilter === '' || deal.status === statusFilter;
        
        return matchesSearch && matchesStatus;
    });

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center py-5">
                <div className="text-center">
                    <div 
                        className="spinner-border" 
                        style={{ color: '#F8B952', width: '3rem', height: '3rem' }}
                    ></div>
                    <p className="text-white mt-3">Loading deals...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger" style={{ 
                background: 'rgba(220, 53, 69, 0.1)', 
                border: '1px solid rgba(220, 53, 69, 0.3)',
                color: '#dc3545'
            }}>
                {error}
            </div>
        );
    }

    return (
        <div className="h-100" style={{ background: 'transparent', minHeight: '100vh' }}>
            {/* Header */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">
                <div className='flex-shrink:0'>
                    <h2 className="text-white fw-bold mb-1">Face-to-Face Deals</h2>
                    <p className="text-light opacity-75 mb-0">Manage high-value investor deal requests</p>
                </div>
                <div className="d-flex flex-column flex-sm-row gap-2 gap-sm-3 w-100 w-md-auto">
                    <button
                        className="btn d-flex align-items-center gap-2"
                        onClick={loadDeals}
                        style={{
                            background: 'rgba(248, 185, 52, 0.1)',
                            border: '1px solid rgba(248, 185, 52, 0.3)',
                            borderRadius: '8px',
                            color: '#F8B952',
                            padding: '8px 16px'
                        }}
                    >
                        <Download size={16} />
                        Refresh
                    </button>
                    <button
                        className="btn d-flex align-items-center gap-2"
                        style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '8px',
                            color: '#fff',
                            padding: '8px 16px'
                        }}
                    >
                        <Download size={16} />
                        Export
                    </button>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="row g-3 mb-4">
                <div className="col-md-8 col-lg-6">
                    <div className="position-relative">
                        <Search 
                            size={20} 
                            className="position-absolute" 
                            style={{ 
                                left: '16px', 
                                top: '50%', 
                                transform: 'translateY(-50%)', 
                                color: '#848E9C' 
                            }} 
                        />
                        <input
                            type="text"
                            placeholder="Search by name, email, or wallet..."
                            className="form-control ps-5"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '2px solid rgba(248, 185, 52, 0.2)',
                                borderRadius: '12px',
                                color: '#fff',
                                padding: '12px 16px 12px 48px',
                                fontSize: '14px'
                            }}
                        />
                    </div>
                </div>
                <div className="col-md-4 col-lg-3">
                    <select 
                        className="form-select"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            color: '#fff',
                            borderRadius: '12px',
                            padding: '12px 16px'
                        }}
                    >
                        <option value="" style={{ background: '#1a1a1a', color: '#fff' }}>All Status</option>
                        <option value="pending" style={{ background: '#1a1a1a', color: '#fff' }}>Pending</option>
                        <option value="approved" style={{ background: '#1a1a1a', color: '#fff' }}>Approved</option>
                        <option value="rejected" style={{ background: '#1a1a1a', color: '#fff' }}>Rejected</option>
                    </select>
                </div>
                <div className="col-md-4 col-lg-3">
                    <button 
                        className="btn w-100 d-flex align-items-center justify-content-center gap-2"
                        style={{ 
                            background: 'rgba(255,255,255,0.05)',
                            border: '2px solid rgba(248, 185, 52, 0.2)', 
                            borderRadius: '12px',
                            color: '#fff',
                            padding: '12px 16px'
                        }}
                    >
                        <Filter size={16} />
                        Filter
                    </button>
                </div>
            </div>

            {/* Deals Table */}
            <div 
                className="card border-0"
                style={{
                    background: 'rgba(255,255,255,0.02)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '16px',
                    border: '1px solid rgba(248, 185, 52, 0.1)'
                }}
            >
                <div className="card-body p-0">
                    {filteredDeals.length === 0 ? (
                        <div className="text-center py-5">
                            <div className="mb-3" style={{ fontSize: '4rem', opacity: 0.3 }}>💼</div>
                            <h4 className="text-white mb-2">No Deals Found</h4>
                            <p style={{ color: '#848E9C' }}>
                                {deals.length === 0 
                                    ? "No face-to-face deals have been submitted yet."
                                    : "No deals match your search criteria."
                                }
                            </p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table 
                                className="table mb-0" 
                                style={{ 
                                    color: '#fff',
                                    background: 'transparent'
                                }}
                            >
                                <thead style={{ 
                                    borderBottom: '2px solid rgba(248, 185, 52, 0.2)',
                                    background: 'rgba(0, 0, 0, 0.2)'
                                }}>
                                    <tr>
                                        <th style={{ 
                                            background: 'transparent', 
                                            border: 'none', 
                                            padding: '20px',
                                            color: '#F8B952',
                                            fontWeight: '600',
                                            fontSize: '14px'
                                        }}>
                                            <div className="d-flex align-items-center gap-2">
                                                <User size={16} />
                                                Customer
                                            </div>
                                        </th>
                                        <th style={{ 
                                            background: 'transparent', 
                                            border: 'none', 
                                            padding: '20px',
                                            color: '#F8B952',
                                            fontWeight: '600',
                                            fontSize: '14px'
                                        }}>
                                            <div className="d-flex align-items-center gap-2">
                                                <Wallet size={16} />
                                                Wallet
                                            </div>
                                        </th>
                                        <th style={{ 
                                            background: 'transparent', 
                                            border: 'none', 
                                            padding: '20px',
                                            color: '#F8B952',
                                            fontWeight: '600',
                                            fontSize: '14px'
                                        }}>
                                            <div className="d-flex align-items-center gap-2">
                                                <FileImage size={16} />
                                                Payment Proof
                                            </div>
                                        </th>
                                        <th style={{ 
                                            background: 'transparent', 
                                            border: 'none', 
                                            padding: '20px',
                                            color: '#F8B952',
                                            fontWeight: '600',
                                            fontSize: '14px'
                                        }}>
                                            <div className="d-flex align-items-center gap-2">
                                                <Calendar size={16} />
                                                Date
                                            </div>
                                        </th>
                                        <th style={{ 
                                            background: 'transparent', 
                                            border: 'none', 
                                            padding: '20px',
                                            color: '#F8B952',
                                            fontWeight: '600',
                                            fontSize: '14px'
                                        }}>
                                            Status
                                        </th>
                                        <th style={{ 
                                            background: 'transparent', 
                                            border: 'none', 
                                            padding: '20px',
                                            color: '#F8B952',
                                            fontWeight: '600',
                                            fontSize: '14px'
                                        }}>
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredDeals.map((deal, index) => (
                                        <tr 
                                            key={deal._id}
                                            style={{
                                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.background = 'rgba(248, 185, 52, 0.05)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = 'transparent';
                                            }}
                                        >
                                            <td style={{ 
                                                border: 'none', 
                                                padding: '20px',
                                                color: '#fff',
                                                background: 'transparent'
                                            }}>
                                                <div>
                                                    <div className="fw-semibold mb-1" style={{ color: '#fff' }}>
                                                        {deal.fullName}
                                                    </div>
                                                    <div className="small" style={{ color: '#848E9C' }}>
                                                        {deal.email}
                                                    </div>
                                                    <div className="small" style={{ color: '#848E9C' }}>
                                                        {deal.phoneNumber}
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ 
                                                border: 'none', 
                                                padding: '20px',
                                                color: '#fff',
                                                background: 'transparent'
                                            }}>
                                                <div className="font-monospace small" style={{ color: '#E4E4E7' }}>
                                                    {deal.walletAddress?.substring(0, 20)}...
                                                </div>
                                            </td>
                                            <td style={{ 
                                                border: 'none', 
                                                padding: '20px',
                                                color: '#fff',
                                                background: 'transparent'
                                            }}>
                                                {deal.paymentScreenshot ? (
                                                    <span 
                                                        className="badge d-flex align-items-center gap-1"
                                                        style={{
                                                            background: 'rgba(14, 203, 129, 0.2)',
                                                            color: '#0ECB81',
                                                            border: '1px solid rgba(14, 203, 129, 0.3)',
                                                            borderRadius: '8px',
                                                            padding: '6px 12px',
                                                            width: 'fit-content'
                                                        }}
                                                    >
                                                        <Check size={12} />
                                                        Uploaded
                                                    </span>
                                                ) : (
                                                    <span 
                                                        className="badge d-flex align-items-center gap-1"
                                                        style={{
                                                            background: 'rgba(248, 185, 52, 0.2)',
                                                            color: '#F8B952',
                                                            border: '1px solid rgba(248, 185, 52, 0.3)',
                                                            borderRadius: '8px',
                                                            padding: '6px 12px',
                                                            width: 'fit-content'
                                                        }}
                                                    >
                                                        <Clock size={12} />
                                                        Pending
                                                    </span>
                                                )}
                                            </td>
                                            <td style={{ 
                                                border: 'none', 
                                                padding: '20px',
                                                color: '#fff',
                                                background: 'transparent'
                                            }}>
                                                <div style={{ color: '#E4E4E7' }}>
                                                    {formatDate(deal.createdAt)}
                                                </div>
                                            </td>
                                            <td style={{ 
                                                border: 'none', 
                                                padding: '20px',
                                                color: '#fff',
                                                background: 'transparent'
                                            }}>
                                                {getStatusBadge(deal.status || 'pending')}
                                            </td>
                                            <td style={{ 
                                                border: 'none', 
                                                padding: '20px',
                                                color: '#fff',
                                                background: 'transparent'
                                            }}>
                                                <div className="d-flex gap-2">
                                                    <button
                                                        className="btn btn-sm d-flex align-items-center justify-content-center"
                                                        onClick={() => handleViewDetails(deal)}
                                                        style={{ 
                                                            background: 'rgba(79, 172, 254, 0.1)',
                                                            border: '1px solid rgba(79, 172, 254, 0.3)',
                                                            borderRadius: '8px',
                                                            color: '#4FACFE',
                                                            width: '36px',
                                                            height: '36px'
                                                        }}
                                                    >
                                                        <Eye size={14} />
                                                    </button>
                                                    <button
                                                        className="btn btn-sm d-flex align-items-center justify-content-center"
                                                        onClick={() => handleDelete(deal._id)}
                                                        style={{ 
                                                            background: 'rgba(220, 53, 69, 0.1)',
                                                            border: '1px solid rgba(220, 53, 69, 0.3)',
                                                            borderRadius: '8px',
                                                            color: '#dc3545',
                                                            width: '36px',
                                                            height: '36px'
                                                        }}
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal for viewing deal details */}
            {showModal && selectedDeal && (
                <div 
                    className="modal fade show d-block" 
                    style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}
                    onClick={() => setShowModal(false)}
                >
                    <div 
                        className="modal-dialog modal-lg"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div 
                            className="modal-content"
                            style={{
                                background: 'rgba(16, 16, 16, 0.95)',
                                backdropFilter: 'blur(20px)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '16px'
                            }}
                        >
                            <div className="modal-header border-0">
                                <h5 className="modal-title text-white">Deal Details</h5>
                                <button
                                    type="button"
                                    className="btn-close btn-close-white"
                                    onClick={() => setShowModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <h6 className="text-light mb-2">Customer Information</h6>
                                        <div className="text-white mb-1"><strong>Name:</strong> {selectedDeal.fullName}</div>
                                        <div className="text-white mb-1"><strong>Email:</strong> {selectedDeal.email}</div>
                                        <div className="text-white mb-1"><strong>Phone:</strong> {selectedDeal.phoneNumber}</div>
                                    </div>
                                    <div className="col-md-6">
                                        <h6 className="text-light mb-2">Wallet Information</h6>
                                        <div className="text-white mb-1">
                                            <strong>Address:</strong>
                                            <div className="font-monospace small mt-1 p-2 rounded" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                                {selectedDeal.walletAddress}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <h6 className="text-light mb-2">Message</h6>
                                        <div className="text-white p-3 rounded" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                            {selectedDeal.message || 'No message provided'}
                                        </div>
                                    </div>
                                    {selectedDeal.paymentScreenshot && (
                                        <div className="col-12">
                                            <h6 className="text-light mb-2">Payment Screenshot</h6>
                                            <img 
                                                src={selectedDeal.paymentScreenshot} 
                                                alt="Payment proof" 
                                                className="img-fluid rounded"
                                                style={{ maxHeight: '400px', width: 'auto' }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="modal-footer border-0">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                    style={{
                                        background: 'rgba(255,255,255,0.1)',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        color: '#fff'
                                    }}
                                >
                                    Close
                                </button>
                                {selectedDeal?.status !== 'approved' && (
                                    <button
                                        type="button"
                                        className="btn btn-success"
                                        onClick={() => handleStatusUpdate(selectedDeal._id, 'approved')}
                                        style={{
                                            background: 'linear-gradient(135deg, #0ECB81 0%, #24E795 100%)',
                                            border: 'none'
                                        }}
                                    >
                                        Approve Deal
                                    </button>
                                )}
                                {selectedDeal?.status !== 'rejected' && (
                                    <button
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={() => handleStatusUpdate(selectedDeal._id, 'rejected')}
                                        style={{
                                            background: 'linear-gradient(135deg, #dc3545 0%, #e74c3c 100%)',
                                            border: 'none'
                                        }}
                                    >
                                        Reject Deal
                                    </button>
                                )}
                                {selectedDeal?.status !== 'pending' && (
                                    <button
                                        type="button"
                                        className="btn btn-warning"
                                        onClick={() => handleStatusUpdate(selectedDeal._id, 'pending')}
                                        style={{
                                            background: 'linear-gradient(135deg, #F8B952 0%, #ffc107 100%)',
                                            border: 'none',
                                            color: '#000'
                                        }}
                                    >
                                        Mark Pending
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DealsTable;
