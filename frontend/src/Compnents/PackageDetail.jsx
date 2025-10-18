import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, Check, Shield, Zap, AlertCircle } from 'lucide-react';
import BTC from '../assets/btc.png';
import ETHEREUM from '../assets/ethereum.png';
import TRON from '../assets/tron.png';
import BEP20 from '../assets/bep20.png';
import { flashOrderService } from '../services/api';

const PackageDetail = () => {
    const { packageId } = useParams();
    const navigate = useNavigate();
    
    const BTCWALLET = "1EXJUoEtWUmxJYxLe98sDHi9DSNsa1NQ5y";
    const ETHEREUMWALLET = "0x4610514be6ab921463df586e02c656d9c73bcd6b";
    const TRONWALLET = "TA8o1uAvtz7Q2vxPTFgrPrt3nieQp9MEqZ";
    const BEP20WALLET = "0x4610514be6ab921463df586e02c656d9c73bcd6b";
    const [uploadedFile, setUploadedFile] = useState(null);
    const [activeTab, setActiveTab] = useState('usdt');
    const [formData, setFormData] = useState({
        fullName: '',
        whatsappNumber: '',
        walletAddress: '',
        plan: '',
        transactionId: ''
    });
    const [confirmed, setConfirmed] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    // Package data (same as in CryptoLandingPage)
    const packages = [
        {
            id: 1,
            name: 'Demo Deal',
            price: '$50 -> 500 FLASH',
            multiplier: '20x',
            features: [
                '180 Days Validity',
                'Tradable on All Exchanges',
                'Transferable to All Wallets',
                'Instant Delivery',
                'Usable on Gambling & Trading Sites',
                'No KYC Required',
            ],
            popular: false,
            color: 'linear-gradient(135deg, #03fc35 0%, #03c6fc 100%)',
        },
        {
            id: 2,
            name: 'Starter Deal',
            price: '$100 ➝ 10,000 FLASH',
            multiplier: '20x',
            features: [
               '180 Days Validity',
                'Tradable on All Exchanges',
                'Transferable to All Wallets',
                'Instant Delivery',
                'Usable on Gambling & Trading Sites',
                'No KYC Required',
            ],
            popular: false,
            color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        },
        {
            id: 3,
            name: 'Basic Deal',
            price: '$200 ➝ 20,000 FLASH',
            multiplier: '2x',
            features: [
                '180 Days Validity',
                'Tradable on All Exchanges',
                'Transferable to All Wallets',
                'Instant Delivery',
                'Usable on Gambling & Trading Sites',
                'No KYC Required',
            ],
            popular: false,
            color: 'linear-gradient(135deg, #03c6fc 0%, #fc03c6 100%)',
        },
        {
            id: 4,
            name: 'Standard Deal',
            price: ' $500 ➝ 50,000 FLASH',
            multiplier: '5x',
            features: [
                '180 Days Validity',
                'Tradable on All Exchanges',
                'Transferable to All Wallets',
                'Instant Delivery',
                'Usable on Gambling & Trading Sites',
                'No KYC Required',
            ],
            popular: true,
            color: 'linear-gradient(135deg, #fc03c6 0%, #03fc35 100%)',
        },
        {
            id: 5,
            name: 'Pro Deal',
            price: '$1,000 ➝ 100,000 FLASH',
            multiplier: '10x',
            features: [
                '180 Days Validity',
                'Tradable on All Exchanges',
                'Transferable to All Wallets',
                'Instant Delivery',
                'Usable on Gambling & Trading Sites',
                'No KYC Required',
            ],
            popular: false,
            color: 'linear-gradient(135deg, #03fc35 0%, #03c6fc 100%)',
        },
        {
            id: 6,
            name: 'Elite Deal',
            price: '$2,000 ➝ 200,000 FLASH',
            multiplier: '25x',
            features: [
                '180 Days Validity',
                'Tradable on All Exchanges',
                'Transferable to All Wallets',
                'Instant Delivery',
                'Usable on Gambling & Trading Sites',
                'No KYC Required',
            ],
            popular: false,
            color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        },
         {
            id: 7,
            name: ' Prime Deal',
            price: ' $3,000 ➝ 300,000 FLASH',
            multiplier: '25x',
            features: [
                '180 Days Validity',
                'Tradable on All Exchanges',
                'Transferable to All Wallets',
                'Instant Delivery',
                'Usable on Gambling & Trading Sites',
                'No KYC Required',
            ],
            popular: false,
            color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        },
         {
            id: 8,
            name: 'Executive Deal',
            price: '$5,000 ➝ 500,000 FLASH',
            multiplier: '25x',
            features: [
                '180 Days Validity',
                'Tradable on All Exchanges',
                'Transferable to All Wallets',
                'Instant Delivery',
                'Usable on Gambling & Trading Sites',
                'No KYC Required',
            ],
            popular: false,
            color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        },
         {
            id: 9,
            name: 'Ultimate Deal',
            price: '$10,000 ➝ 1,000,000 FLASH',
            multiplier: '25x',
            features: [
                '180 Days Validity',
                'Tradable on All Exchanges',
                'Transferable to All Wallets',
                'Instant Delivery',
                'Usable on Gambling & Trading Sites',
                'No KYC Required',
            ],
            popular: false,
            color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        },
    ];

    // Find the selected package based on the ID from URL params
    const selectedPackage = packages.find(pkg => pkg.id === parseInt(packageId));

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            setUploadedFile(file);
        }
    };

    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (!uploadedFile) {
                throw new Error('Payment proof is required');
            }

            // Convert file to base64
            const base64Proof = await convertToBase64(uploadedFile);

            const orderData = {
                ...formData,
                plan: selectedPackage.name,
                screenshot: base64Proof
            };

            await flashOrderService.createFlashOrder(orderData);
            
            setSuccess(true);
            setFormData({
                fullName: '',
                whatsappNumber: '',
                walletAddress: '',
                plan: '',
                transactionId: ''
            });
            setUploadedFile(null);

        } catch (error) {
            setError(error.response?.data?.message || error.message || 'Failed to submit order');
        } finally {
            setLoading(false);
        }
    };

    if (!selectedPackage) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh', background: '#0c0c0c' }}>
                <div className="text-center">
                    <p className="text-white mb-3">Package not found.</p>
                    <button 
                        className="btn btn-primary"
                        onClick={() => navigate('/')}
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ background: 'linear-gradient(135deg, #0C0C0C 0%, #1A1A1A 100%)', minHeight: '100vh' }}>
            {/* Header */}
            <nav
                className="navbar navbar-expand-lg navbar-dark fixed-top"
                style={{
                    background: 'rgba(12, 12, 12, 0.98)',
                    backdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(248, 185, 52, 0.1)',
                    boxShadow: '0 2px 30px rgba(0, 0, 0, 0.8)',
                    zIndex: 1000,
                }}
            >
                <div className="container-fluid px-4">
                    <a
                        className="navbar-brand fw-bold d-flex align-items-center"
                        href="#"
                        style={{
                            background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontSize: '1.75rem',
                            letterSpacing: '-0.5px',
                        }}
                    >
                       Flash
                    </a>
                    <button
                        className="btn btn-outline-light ms-auto fw-semibold"
                        onClick={() => navigate('/')}
                        style={{
                            borderRadius: '12px',
                            borderColor: 'rgba(248, 185, 52, 0.3)',
                            color: '#E4E4E7',
                            padding: '8px 20px',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(248, 185, 52, 0.1)';
                            e.target.style.borderColor = '#F8B952';
                            e.target.style.color = '#F8B952';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.borderColor = 'rgba(248, 185, 52, 0.3)';
                            e.target.style.color = '#E4E4E7';
                        }}
                    >
                        <ArrowLeft size={18} className="me-2" />
                        Back to Home
                    </button>
                </div>
            </nav>

            {/* Package Detail Section */}
            <section className="py-5" style={{ paddingTop: '120px !important' }}>
                <div className="container" style={{ maxWidth: '1430px' }}>
                    <div className="row justify-content-center">
                        <div className="col-lg-8 col-md-10">
                            <div
                                className="card border-0 position-relative"
                                style={{
                                    background: selectedPackage.popular
                                        ? 'linear-gradient(135deg, rgba(248, 185, 52, 0.1) 0%, rgba(12, 12, 12, 0.9) 100%)'
                                        : 'rgba(255, 255, 255, 0.03)',
                                    backdropFilter: 'blur(20px)',
                                    borderRadius: '20px',
                                    border: selectedPackage.popular
                                        ? '2px solid rgba(248, 185, 52, 0.3)'
                                        : '1px solid rgba(255, 255, 255, 0.08)',
                                    boxShadow: selectedPackage.popular
                                        ? '0 25px 80px rgba(248, 185, 52, 0.2)'
                                        : '0 15px 60px rgba(0, 0, 0, 0.4)',
                                    overflow: 'hidden',
                                }}
                            >
                                {selectedPackage.popular && (
                                    <>
                                        <div className="position-absolute top-0 start-50 translate-middle-x">
                                            <span
                                                className="badge px-4 py-2 fw-semibold"
                                                style={{
                                                    background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                                                    borderRadius: '15px',
                                                    fontSize: '14px',
                                                    color: '#000',
                                                    marginTop: '15px',
                                                    boxShadow: '0 8px 25px rgba(248, 185, 52, 0.3)',
                                                }}
                                            >
                                                🔥 MOST POPULAR CHOICE
                                            </span>
                                        </div>
                                        {/* Glow effect for popular package */}
                                        <div
                                            className="position-absolute top-0 start-0 w-100 h-100"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(248, 185, 52, 0.05) 0%, transparent 100%)',
                                                borderRadius: '20px',
                                                animation: 'pulse 3s infinite',
                                            }}
                                        ></div>
                                    </>
                                )}

                                <div className="card-body p-5 text-center text-white position-relative">
                                    <div className="mb-4">
                                        <div
                                            style={{
                                                width: '120px',
                                                height: '120px',
                                                background: selectedPackage.color,
                                                borderRadius: '24px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                margin: '0 auto',
                                                fontSize: '2.5rem',
                                                fontWeight: 'bold',
                                                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.3)',
                                                position: 'relative',
                                            }}
                                        >
                                            {selectedPackage.multiplier}
                                            {/* Badge for savings */}
                                            <div
                                                className="position-absolute"
                                                style={{
                                                    top: '-10px',
                                                    right: '-10px',
                                                    background: '#0ECB81',
                                                    color: '#fff',
                                                    borderRadius: '12px',
                                                    padding: '4px 8px',
                                                    fontSize: '12px',
                                                    fontWeight: '600',
                                                }}
                                            >
                                                SAVE 25%
                                            </div>
                                        </div>
                                    </div>

                                    <h2 className="fw-bold mb-4" style={{ fontSize: '2rem', color: '#FFFFFF' }}>
                                        {selectedPackage.name}
                                    </h2>

                                    <div className="mb-4">
                                        <div className="d-flex align-items-center justify-content-center mb-2">
                                            <span
                                                className="text-decoration-line-through me-3"
                                                style={{ color: '#848E9C', fontSize: '18px' }}
                                            >
                                                {selectedPackage.originalPrice}
                                            </span>
                                            <span
                                                className="badge"
                                                style={{
                                                    background: '#F6465D',
                                                    fontSize: '12px',
                                                    padding: '6px 12px',
                                                    borderRadius: '8px',
                                                }}
                                            >
                                                LIMITED OFFER
                                            </span>
                                        </div>
                                        <div className="display-4 fw-bold mb-2" style={{ color: '#F8B952' }}>
                                            {selectedPackage.price}
                                        </div>
                                        <small style={{ color: '#B7BDC6' }}>One-time payment • Instant activation</small>
                                    </div>

                                    <div className="mb-5">
                                        <p className="lead" style={{ color: '#E4E4E7', fontSize: '18px', lineHeight: '1.6' }}>
                                            Unlock the full potential of <strong style={{ color: '#F8B952' }}>{selectedPackage.multiplier} FLASH</strong> with advanced
                                            trading algorithms and institutional-grade security.
                                        </p>
                                    </div>

                                    <div className="row mb-5">
                                        <div className="col-md-6">
                                            <ul className="list-unstyled text-start">
                                                {selectedPackage.features.slice(0, Math.ceil(selectedPackage.features.length / 2)).map((feature, index) => (
                                                    <li key={index} className="mb-3 d-flex align-items-start">
                                                        <div
                                                            style={{
                                                                width: '24px',
                                                                height: '24px',
                                                                background: '#0ECB81',
                                                                borderRadius: '50%',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                marginRight: '12px',
                                                                marginTop: '2px',
                                                                flexShrink: 0,
                                                            }}
                                                        >
                                                            <Check size={14} className="text-white" />
                                                        </div>
                                                        <span style={{ color: '#E4E4E7', fontSize: '15px' }}>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="col-md-6">
                                            <ul className="list-unstyled text-start">
                                                {selectedPackage.features.slice(Math.ceil(selectedPackage.features.length / 2)).map((feature, index) => (
                                                    <li key={index} className="mb-3 d-flex align-items-start">
                                                        <div
                                                            style={{
                                                                width: '24px',
                                                                height: '24px',
                                                                background: '#0ECB81',
                                                                borderRadius: '50%',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                marginRight: '12px',
                                                                marginTop: '2px',
                                                                flexShrink: 0,
                                                            }}
                                                        >
                                                            <Check size={14} className="text-white" />
                                                        </div>
                                                        <span style={{ color: '#E4E4E7', fontSize: '15px' }}>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                   
                                    <div className="mt-4 d-flex justify-content-center align-items-center gap-3">
                                        <div className="d-flex align-items-center">
                                            <Shield size={16} style={{ color: '#0ECB81' }} className="me-2" />
                                            <small style={{ color: '#B7BDC6' }}>Secure Payment</small>
                                        </div>
                                        <div style={{ width: '1px', height: '16px', background: 'rgba(255, 255, 255, 0.2)' }}></div>
                                        <div className="d-flex align-items-center">
                                            <Zap size={16} style={{ color: '#F8B952' }} className="me-2" />
                                            <small style={{ color: '#B7BDC6' }}>Instant Activation</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Payment Methods Section */}
            <section className="py-5">
                <div className="container" style={{ maxWidth: '1430px' }}>
                    <div className="row justify-content-center">
                        <div className="col-lg-8 col-md-10">
                            <div
                                className="card border-0"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    backdropFilter: 'blur(20px)',
                                    borderRadius: '20px',
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                    boxShadow: '0 15px 60px rgba(0, 0, 0, 0.4)',
                                }}
                            >
                                <div className="card-body p-5">
                                    <div className="text-center mb-5">
                                        <div className="mb-3">
                                            <span
                                                className="badge px-4 py-2"
                                                style={{
                                                    background: 'rgba(248, 185, 52, 0.1)',
                                                    color: '#F8B952',
                                                    border: '1px solid rgba(248, 185, 52, 0.2)',
                                                    borderRadius: '50px',
                                                    fontSize: '14px',
                                                }}
                                            >
                                                PAYMENT METHOD
                                            </span>
                                        </div>
                                        <h3 className="fw-bold text-white mb-3" style={{ fontSize: '1.75rem' }}>
                                            Scan QR Code or Use Wallet Address
                                        </h3>
                                        <p className="mb-4" style={{ color: '#B7BDC6', fontSize: '16px', lineHeight: '1.6' }}>
                                            Choose your preferred payment method and send <strong style={{ color: '#F8B952' }}>{selectedPackage.price}</strong> to complete your order.
                                            Then upload the payment screenshot below.
                                        </p>
                                    </div>

                                    {/* Payment Tabs */}
                                    <div className="mb-5">
                                        <ul className="nav nav-tabs border-0 d-flex justify-content-center mb-4" style={{ gap: '1rem' }}>
                                            <li className="nav-item">
                                                <button
                                                    className={`nav-link fw-semibold px-4 py-3 ${activeTab === 'usdt' ? 'active' : ''}`}
                                                    style={{
                                                        background: activeTab === 'usdt' 
                                                            ? 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)'
                                                            : 'rgba(255, 255, 255, 0.05)',
                                                        color: activeTab === 'usdt' ? '#000' : '#B7BDC6',
                                                        border: activeTab === 'usdt' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                                                        borderRadius: '12px',
                                                        fontSize: '15px',
                                                        transition: 'all 0.3s ease',
                                                        boxShadow: activeTab === 'usdt' ? '0 8px 25px rgba(248, 185, 52, 0.3)' : 'none',
                                                    }}
                                                    onClick={() => setActiveTab('usdt')}
                                                >
                                                    USDT
                                                </button>
                                            </li>
                                            <li className="nav-item">
                                                <button
                                                    className={`nav-link fw-semibold px-4 py-3 ${activeTab === 'btc' ? 'active' : ''}`}
                                                    style={{
                                                        background: activeTab === 'btc' 
                                                            ? 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)'
                                                            : 'rgba(255, 255, 255, 0.05)',
                                                        color: activeTab === 'btc' ? '#000' : '#B7BDC6',
                                                        border: activeTab === 'btc' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                                                        borderRadius: '12px',
                                                        fontSize: '15px',
                                                        transition: 'all 0.3s ease',
                                                        boxShadow: activeTab === 'btc' ? '0 8px 25px rgba(248, 185, 52, 0.3)' : 'none',
                                                    }}
                                                    onClick={() => setActiveTab('btc')}
                                                >
                                                    Bitcoin
                                                </button>
                                            </li>
                                            <li className="nav-item">
                                                <button
                                                    className={`nav-link fw-semibold px-4 py-3 ${activeTab === 'eth' ? 'active' : ''}`}
                                                    style={{
                                                        background: activeTab === 'eth' 
                                                            ? 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)'
                                                            : 'rgba(255, 255, 255, 0.05)',
                                                        color: activeTab === 'eth' ? '#000' : '#B7BDC6',
                                                        border: activeTab === 'eth' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                                                        borderRadius: '12px',
                                                        fontSize: '15px',
                                                        transition: 'all 0.3s ease',
                                                        boxShadow: activeTab === 'eth' ? '0 8px 25px rgba(248, 185, 52, 0.3)' : 'none',
                                                    }}
                                                    onClick={() => setActiveTab('eth')}
                                                >
                                                    Ethereum
                                                </button>
                                            </li>
                                        </ul>

                                        {/* Tab Content */}
                                        <div className="tab-content">
                                            {/* USDT Tab */}
                                            {activeTab === 'usdt' && (
                                                <div className="tab-pane fade show active">
                                                    <div className="row g-4">
                                                        <div className="col-md-6">
                                                            <div
                                                            
                                                                className="p-4 text-center"
                                                                style={{
                                                                    background: 'rgba(14, 203, 129, 0.05)',
                                                                    borderRadius: '16px',
                                                                    border: '1px solid rgba(14, 203, 129, 0.2)',
                                                                }}
                                                            >
                                                                <h5 className="text-white fw-semibold mb-4">USDT (TRC20)</h5>
                                                                
                                                                {/* QR Code */}
                                                                <div
                                                                    className="mb-4 mx-auto"
                                                                    style={{
                                                                        width: '200px',
                                                                        height: '200px',
                                                                        background: 'rgba(255, 255, 255, 0.9)',
                                                                        borderRadius: '12px',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                        border: '3px solid #0ECB81',
                                                                        overflow: 'hidden',
                                                                    }}
                                                                >
                                                                    <img
                                                                        src={TRON}
                                                                        alt="USDT TRC20 QR Code"
                                                                        style={{
                                                                            width: '100%',
                                                                            height: '100%',
                                                                            objectFit: 'cover',
                                                                        }}
                                                                    />
                                                                </div>

                                                                <div
                                                                    className="p-3"
                                                                    style={{
                                                                        background: 'rgba(0, 0, 0, 0.3)',
                                                                        borderRadius: '8px',
                                                                        border: '1px solid rgba(14, 203, 129, 0.3)',
                                                                    }}
                                                                >
                                                                    <small className="text-white fw-semibold d-block mb-2">Wallet Address:</small>
                                                                    <code
                                                                        style={{
                                                                            color: '#0ECB81',
                                                                            fontSize: '12px',
                                                                            wordBreak: 'break-all',
                                                                            background: 'none',
                                                                        }}
                                                                    >
                                                                        {TRONWALLET}
                                                                    </code>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6">
                                                            <div
                                                                className="p-4 text-center"
                                                                style={{
                                                                    background: 'rgba(248, 185, 52, 0.05)',
                                                                    borderRadius: '16px',
                                                                    border: '1px solid rgba(248, 185, 52, 0.2)',
                                                                }}
                                                            >
                                                                <h5 className="text-white fw-semibold mb-4">USDT (BEP20)</h5>
                                                                
                                                                {/* QR Code */}
                                                                <div
                                                                    className="mb-4 mx-auto"
                                                                    style={{
                                                                        width: '200px',
                                                                        height: '200px',
                                                                        background: 'rgba(255, 255, 255, 0.9)',
                                                                        borderRadius: '12px',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                        border: '3px solid #F8B952',
                                                                        overflow: 'hidden',
                                                                    }}
                                                                >
                                                                    <img
                                                                        src={BEP20}
                                                                        alt="USDT BEP20 QR Code"
                                                                        style={{
                                                                            width: '100%',
                                                                            height: '100%',
                                                                            objectFit: 'cover',
                                                                        }}
                                                                    />
                                                                </div>

                                                                <div
                                                                    className="p-3"
                                                                    style={{
                                                                        background: 'rgba(0, 0, 0, 0.3)',
                                                                        borderRadius: '8px',
                                                                        border: '1px solid rgba(248, 185, 52, 0.3)',
                                                                    }}
                                                                >
                                                                    <small className="text-white fw-semibold d-block mb-2">Wallet Address:</small>
                                                                    <code
                                                                        style={{
                                                                            color: '#F8B952',
                                                                            fontSize: '12px',
                                                                            wordBreak: 'break-all',
                                                                            background: 'none',
                                                                        }}
                                                                    >
                                                                        {BEP20WALLET}
                                                                    </code>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Bitcoin Tab */}
                                            {activeTab === 'btc' && (
                                                <div className="tab-pane fade show active">
                                                    <div className="row justify-content-center">
                                                        <div className="col-md-8">
                                                            <div
                                                                className="p-4 text-center"
                                                                style={{
                                                                    background: 'rgba(255, 159, 28, 0.05)',
                                                                    borderRadius: '16px',
                                                                    border: '1px solid rgba(255, 159, 28, 0.2)',
                                                                }}
                                                            >
                                                                <h5 className="text-white fw-semibold mb-4">Bitcoin (BTC)</h5>
                                                                
                                                                {/* QR Code */}
                                                                <div
                                                                    className="mb-4 mx-auto"
                                                                    style={{
                                                                        width: '200px',
                                                                        height: '200px',
                                                                        background: 'rgba(255, 255, 255, 0.9)',
                                                                        borderRadius: '12px',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                        border: '3px solid #FF9F1C',
                                                                        overflow: 'hidden',
                                                                    }}
                                                                >
                                                                    <img
                                                                        src={BTC}
                                                                        alt="Bitcoin QR Code"
                                                                        style={{
                                                                            width: '100%',
                                                                            height: '100%',
                                                                            objectFit: 'cover',
                                                                        }}
                                                                    />
                                                                </div>

                                                                <div
                                                                    className="p-3"
                                                                    style={{
                                                                        background: 'rgba(0, 0, 0, 0.3)',
                                                                        borderRadius: '8px',
                                                                        border: '1px solid rgba(255, 159, 28, 0.3)',
                                                                    }}
                                                                >
                                                                    <small className="text-white fw-semibold d-block mb-2">Wallet Address:</small>
                                                                    <code
                                                                        style={{
                                                                            color: '#FF9F1C',
                                                                            fontSize: '12px',
                                                                            wordBreak: 'break-all',
                                                                            background: 'none',
                                                                        }}
                                                                    >
                                                                        {BTCWALLET}
                                                                    </code>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Ethereum Tab */}
                                            {activeTab === 'eth' && (
                                                <div className="tab-pane fade show active">
                                                    <div className="row justify-content-center">
                                                        <div className="col-md-8">
                                                            <div
                                                                className="p-4 text-center"
                                                                style={{
                                                                    background: 'rgba(98, 126, 234, 0.05)',
                                                                    borderRadius: '16px',
                                                                    border: '1px solid rgba(98, 126, 234, 0.2)',
                                                                }}
                                                            >
                                                                <h5 className="text-white fw-semibold mb-4">Ethereum (ETH)</h5>
                                                                
                                                                {/* QR Code */}
                                                                <div
                                                                    className="mb-4 mx-auto"
                                                                    style={{
                                                                        width: '200px',
                                                                        height: '200px',
                                                                        background: 'rgba(255, 255, 255, 0.9)',
                                                                        borderRadius: '12px',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                        border: '3px solid #627EEA',
                                                                        overflow: 'hidden',
                                                                    }}
                                                                >
                                                                    <img
                                                                        src={ETHEREUM}
                                                                        alt="Ethereum QR Code"
                                                                        style={{
                                                                            width: '100%',
                                                                            height: '100%',
                                                                            objectFit: 'cover',
                                                                        }}
                                                                    />
                                                                </div>

                                                                <div
                                                                    className="p-3"
                                                                    style={{
                                                                        background: 'rgba(0, 0, 0, 0.3)',
                                                                        borderRadius: '8px',
                                                                        border: '1px solid rgba(98, 126, 234, 0.3)',
                                                                    }}
                                                                >
                                                                    <small className="text-white fw-semibold d-block mb-2">Wallet Address:</small>
                                                                    <code
                                                                        style={{
                                                                            color: '#627EEA',
                                                                            fontSize: '12px',
                                                                            wordBreak: 'break-all',
                                                                            background: 'none',
                                                                        }}
                                                                    >
                                                                        {ETHEREUMWALLET}
                                                                    </code>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Order Form Section */}
            {success ? (
                <section className="py-5">
                    <div className="container" style={{ maxWidth: '1430px' }}>
                        <div className="row justify-content-center">
                            <div className="col-lg-8 col-md-10">
                                <div
                                    className="card border-0 text-center"
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.03)',
                                        backdropFilter: 'blur(20px)',
                                        borderRadius: '20px',
                                        border: '1px solid rgba(255, 255, 255, 0.08)',
                                        boxShadow: '0 15px 60px rgba(0, 0, 0, 0.4)',
                                    }}
                                >
                                    <div className="card-body p-5">
                                        <div className="mb-4">
                                            <Check size={64} style={{ color: '#0ECB81' }} className="mb-3" />
                                            <h2 className="text-white fw-bold mb-3">Order Submitted Successfully!</h2>
                                            <p className="text-light opacity-75 mb-4">
                                                Your {selectedPackage.name} order has been received and is being processed. 
                                                You will receive verification within 30 minutes.
                                            </p>
                                            <button
                                                className="btn btn-primary btn-lg px-5 py-3"
                                                onClick={() => navigate('/')}
                                                style={{
                                                    background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                                                    border: 'none',
                                                    borderRadius: '15px',
                                                    fontWeight: '600',
                                                    color: '#000'
                                                }}
                                            >
                                                View Other Packages
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            ) : (
            <section className="py-5">
                <div className="container" style={{ maxWidth: '1430px' }}>
                    <div className="row justify-content-center">
                        <div className="col-lg-8 col-md-10">
                            <div
                                className="card border-0"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    backdropFilter: 'blur(20px)',
                                    borderRadius: '20px',
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                    boxShadow: '0 15px 60px rgba(0, 0, 0, 0.4)',
                                }}
                            >
                                <div className="card-body p-5">
                                    <div className="text-center mb-4">
                                        <div className="mb-3">
                                            <span
                                                className="badge px-4 py-2"
                                                style={{
                                                    background: 'rgba(14, 203, 129, 0.1)',
                                                    color: '#0ECB81',
                                                    border: '1px solid rgba(14, 203, 129, 0.2)',
                                                    borderRadius: '50px',
                                                    fontSize: '14px',
                                                }}
                                            >
                                                VERIFICATION REQUIRED
                                            </span>
                                        </div>
                                        <h3 className="fw-bold text-white mb-3" style={{ fontSize: '1.75rem' }}>
                                            Complete Your Order
                                        </h3>
                                        <p className="mb-4" style={{ color: '#B7BDC6', fontSize: '16px', lineHeight: '1.6' }}>
                                            Fill in the required details to activate your <strong style={{ color: '#F8B952' }}>{selectedPackage.name}</strong> package.
                                            All information is encrypted and secure.
                                        </p>
                                    </div>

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

                                    <form onSubmit={e => {
                                        e.preventDefault();
                                        if (!confirmed) {
                                            if (window?.toast) {
                                                window.toast('Please confirm you have sent USDT and uploaded payment proof.', { type: 'warning' });
                                            } else {
                                                alert('Please confirm you have sent USDT and uploaded payment proof.');
                                            }
                                            return;
                                        }
                                        handleSubmit(e);
                                    }}>

                                    {/* Form Fields */}
                                    <div className="row g-4 mb-4">
                                        {/* Full Name */}
                                        <div className="col-md-6">
                                            <label className="form-label text-white fw-semibold mb-2">Full Name</label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                className="form-control"
                                                placeholder="Enter your full name"
                                                value={formData.fullName}
                                                onChange={handleInputChange}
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

                                        {/* WhatsApp Number */}
                                        <div className="col-md-6">
                                            <label className="form-label text-white fw-semibold mb-2">WhatsApp Number</label>
                                            <input
                                                type="tel"
                                                name="whatsappNumber"
                                                className="form-control"
                                                placeholder="+1 234 567 8900"
                                                value={formData.whatsappNumber}
                                                onChange={handleInputChange}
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

                                        {/* Wallet Address */}
                                        <div className="col-12">
                                            <label className="form-label text-white fw-semibold mb-2">Your Wallet Address</label>
                                            <div className="position-relative">
                                                <input
                                                    type="text"
                                                    name="walletAddress"
                                                    className="form-control"
                                                    placeholder="Enter your USDT wallet address"
                                                    value={formData.walletAddress}
                                                    onChange={handleInputChange}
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
                                        </div>

                                        {/* Select Plan */}
                                        <div className="col-md-6">
                                            <label className="form-label text-white fw-semibold mb-2">Select Network</label>
                                            <select
                                                name="plan"
                                                className="form-select"
                                                value={formData.plan || selectedPackage.name}
                                                onChange={handleInputChange}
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
                                            >
                                                <option value="">Choose a network</option>
                                                <option value="TRC20" style={{ background: '#1A1A1A', color: '#fff' }}>TRC20</option>
                                                <option value="BEP20" style={{ background: '#1A1A1A', color: '#fff' }}>BEP20</option>
                                                <option value="ERC20" style={{ background: '#1A1A1A', color: '#fff' }}>ERC20</option>
                                                <option value="BTC" style={{ background: '#1A1A1A', color: '#fff' }}>BTC</option>
                                            </select>
                                        </div>

                                        {/* Transaction ID */}
                                        <div className="col-md-6">
                                            <label className="form-label text-white fw-semibold mb-2">Transaction ID (TXID)</label>
                                            <input
                                                type="text"
                                                name="transactionId"
                                                className="form-control"
                                                placeholder="Enter transaction hash"
                                                value={formData.transactionId}
                                                onChange={handleInputChange}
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
                                    </div>

                                    {/* Upload area */}
                                    <div
                                        className="mb-4"
                                        style={{
                                            border: `2px dashed ${uploadedFile ? '#0ECB81' : 'rgba(248, 185, 52, 0.3)'}`,
                                            borderRadius: '16px',
                                            padding: '2rem',
                                            background: uploadedFile
                                                ? 'rgba(14, 203, 129, 0.05)'
                                                : 'rgba(248, 185, 52, 0.03)',
                                            transition: 'all 0.3s ease',
                                            position: 'relative',
                                            textAlign: 'center',
                                        }}
                                    >
                                        <input
                                            type="file"
                                            id="fileUpload"
                                            className="position-absolute w-100 h-100 opacity-0"
                                            accept="image/*,application/pdf"
                                            onChange={handleFileUpload}
                                            style={{
                                                cursor: 'pointer',
                                                top: 0,
                                                left: 0,
                                                zIndex: 2,
                                            }}
                                        />

                                        <div style={{ pointerEvents: 'none' }}>
                                            <div className="mb-3">
                                                <Upload
                                                    size={48}
                                                    style={{
                                                        color: uploadedFile ? '#0ECB81' : '#F8B952',
                                                        marginBottom: '1rem',
                                                    }}
                                                />
                                            </div>

                                            {uploadedFile ? (
                                                <div>
                                                    <h5 className="text-white fw-semibold mb-2">Payment Screenshot Uploaded!</h5>
                                                    <p className="mb-2" style={{ color: '#0ECB81', fontWeight: '600' }}>
                                                        {uploadedFile.name}
                                                    </p>
                                                    <small style={{ color: '#B7BDC6' }}>
                                                        Click to replace or drag a new file
                                                    </small>
                                                </div>
                                            ) : (
                                                <div>
                                                    <h5 className="text-white fw-semibold mb-2">Upload Payment Screenshot</h5>
                                                    <p className="mb-3" style={{ color: '#B7BDC6' }}>
                                                        Drag and drop your payment confirmation or <span style={{ color: '#F8B952' }}>click to browse</span>
                                                    </p>
                                                    <small style={{ color: '#848E9C' }}>
                                                        Supported formats: JPG, PNG, PDF (Max 10MB)
                                                    </small>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Enhanced Confirmation Checkbox */}
                                    <div className="mb-4">
                                        <div
                                            className="form-check d-flex align-items-start p-4"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(248, 185, 52, 0.08) 0%, rgba(14, 203, 129, 0.05) 100%)',
                                                borderRadius: '16px',
                                                border: '2px solid rgba(248, 185, 52, 0.2)',
                                                transition: 'all 0.3s ease',
                                                position: 'relative',
                                                overflow: 'hidden',
                                            }}
                                        >
                                            {/* Subtle glow effect */}
                                            <div
                                                className="position-absolute top-0 start-0 w-100 h-100"
                                                style={{
                                                    background: 'linear-gradient(45deg, rgba(248, 185, 52, 0.03) 0%, rgba(14, 203, 129, 0.02) 100%)',
                                                    borderRadius: '14px',
                                                }}
                                            ></div>

                                            <input
                                                className="form-check-input me-3"
                                                type="checkbox"
                                                id="confirmCheck"
                                                checked={confirmed}
                                                onChange={e => setConfirmed(e.target.checked)}
                                                style={{
                                                    background: confirmed ? '#0ECB81' : 'rgba(255, 255, 255, 0.1)',
                                                    border: '2px solid #F8B952',
                                                    borderRadius: '6px',
                                                    width: '20px',
                                                    height: '20px',
                                                    marginTop: '2px',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.3s ease',
                                                    position: 'relative',
                                                    zIndex: 2,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                }}
                                                onFocus={e => {
                                                    e.target.style.boxShadow = '0 0 0 3px rgba(248, 185, 52, 0.2)';
                                                    e.target.style.borderColor = '#FCD434';
                                                }}
                                                onBlur={e => {
                                                    e.target.style.boxShadow = 'none';
                                                    e.target.style.borderColor = '#F8B952';
                                                }}
                                            />
                                            {/* Custom tick icon when checked */}
                                            {confirmed && (
                                                <span
                                                    style={{
                                                        position: 'absolute',
                                                        left: '0',
                                                        top: '25px',
                                                        width: '20px',
                                                        height: '20px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        pointerEvents: 'none',
                                                        zIndex: 3,
                                                    }}
                                                >
                                                    <Check size={14} color="#fff" style={{ background: '#0ECB81', borderRadius: '3px', boxShadow: '0 0 0 2px #0ECB81' }} />
                                                </span>
                                            )}
                                            <label
                                                className="form-check-label text-white position-relative"
                                                htmlFor="confirmCheck"
                                                style={{
                                                    lineHeight: '1.6',
                                                    fontSize: '15px',
                                                    fontWeight: '500',
                                                    cursor: 'pointer',
                                                    zIndex: 2,
                                                }}
                                            >
                                                <span style={{ color: '#F8B952', fontWeight: '600' }}>✓ </span>
                                                I confirm I've sent USDT to the correct address and uploaded the payment proof.
                                                <br />
                                                <span style={{ color: '#B7BDC6', fontSize: '14px' }}>
                                                    I understand this transaction is final and non-refundable.
                                                </span>
                                            </label>
                                        </div>
                                    </div>

                                    

                                    {uploadedFile && (
                                        <div
                                            className="alert d-flex align-items-center mb-4"
                                            style={{
                                                background: 'rgba(14, 203, 129, 0.1)',
                                                border: '1px solid rgba(14, 203, 129, 0.2)',
                                                borderRadius: '12px',
                                                color: '#0ECB81',
                                            }}
                                        >
                                            <Check size={20} className="me-3" style={{ flexShrink: 0 }} />
                                            <div>
                                                <strong>Payment proof uploaded successfully!</strong>
                                                <br />
                                                <small>Your order will be verified and activated within 30 minutes.</small>
                                            </div>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        className="btn btn-lg w-100 py-4 fw-semibold"
                                        disabled={!uploadedFile || loading}
                                        style={{
                                            background: (uploadedFile && !loading)
                                                ? 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)'
                                                : 'rgba(255, 255, 255, 0.1)',
                                            border: 'none',
                                            borderRadius: '16px',
                                            color: (uploadedFile && !loading) ? '#000' : '#848E9C',
                                            fontSize: '18px',
                                            cursor: (uploadedFile && !loading) ? 'pointer' : 'not-allowed',
                                            transition: 'all 0.3s ease',
                                            boxShadow: (uploadedFile && !loading)
                                                ? '0 12px 40px rgba(248, 185, 52, 0.3)'
                                                : 'none',
                                        }}
                                        onMouseEnter={(e) => {
                                            if (uploadedFile && !loading) {
                                                e.target.style.transform = 'translateY(-2px)';
                                                e.target.style.boxShadow = '0 16px 50px rgba(248, 185, 52, 0.4)';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (uploadedFile && !loading) {
                                                e.target.style.transform = 'translateY(0)';
                                                e.target.style.boxShadow = '0 12px 40px rgba(248, 185, 52, 0.3)';
                                            }
                                        }}
                                    >
                                        {loading ? (
                                            <div className="d-flex align-items-center justify-content-center">
                                                <div
                                                    className="spinner-border spinner-border-sm me-2"
                                                    style={{ width: '20px', height: '20px' }}
                                                ></div>
                                                Submitting Order...
                                            </div>
                                        ) : uploadedFile ? (
                                            '🚀 Submit for Verification'
                                        ) : (
                                            '📤 Upload Payment Proof First'
                                        )}
                                    </button>

                                    </form>

                                    <div className="text-center mt-4">
                                        <small style={{ color: '#848E9C' }}>
                                            🔒 Your information is encrypted and stored securely. Support available 24/7.
                                        </small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            )}

            {/* Footer */}
         
        </div>
    );
};

export default PackageDetail;