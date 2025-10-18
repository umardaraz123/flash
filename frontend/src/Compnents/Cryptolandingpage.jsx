import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Star, Check, Upload, ArrowRight, Shield, Zap, Users, Globe, ChevronLeft, ChevronRight, CreditCard, Wallet, Clock,MessageCircle } from 'lucide-react';
import heroImage from '../assets/Hero-sec-img.png'; // Adjust the path as necessary
import ContactForm from '../components/ContactForm';
import { Link } from 'react-router-dom';
// Add custom styles for modern crypto UI with smooth particle animations
const customStyles = `
    /* Infinite moving particle animations with no delays */
    @keyframes particleFloat {
        0% { 
                                <li className="mb-3">
                                    <Link
                                        to="/privacy-policy"
                                        className="text-decoration-none"
                                        style={{
                                            color: '#fff',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#F8B952'}
                                        onMouseLeave={(e) => e.target.style.color = '#fff'}
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        to="/terms-of-service"
                                        className="text-decoration-none"
                                        style={{
                                            color: '#fff',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#F8B952'}
                                        onMouseLeave={(e) => e.target.style.color = '#fff'}
                                    >
                                        Terms of Service
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        to="/risk-disclosure"
                                        className="text-decoration-none"
                                        style={{
                                            color: '#fff',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#F8B952'}
                                        onMouseLeave={(e) => e.target.style.color = '#fff'}
                                    >
                                        Risk Disclosure
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        to="/cookie-policy"
                                        className="text-decoration-none"
                                        style={{
                                            color: '#fff',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#F8B952'}
                                        onMouseLeave={(e) => e.target.style.color = '#fff'}
                                    >
                                        Cookie Policy
                                    </Link>
                                </li>
                                <li className="mt-4">
                                    <Link
                                        to="/"
                                        className="btn btn-sm px-4 py-2"
                                        style={{
                                            background: '#F8B952',
                                            color: '#fff',
                                            borderRadius: '12px',
                                            fontWeight: 600,
                                            fontSize: '14px',
                                            boxShadow: '0 4px 16px rgba(248, 185, 52, 0.08)',
                                            transition: 'all 0.2s',
                                        }}
                                        onMouseEnter={e => {
                                            e.target.style.background = '#FFD366';
                                            e.target.style.color = '#111';
                                        }}
                                        onMouseLeave={e => {
                                            e.target.style.background = '#F8B952';
                                            e.target.style.color = '#fff';
                                        }}
                                    >
                                        ← Go Back Home
                                    </Link>
                                </li>
    }
    
    .stat-item {
        transition: all 0.3s ease;
    }
    
    .stat-item:hover {
        transform: translateY(-5px);
    }
    
    /* Custom scrollbar */
    ::-webkit-scrollbar {
        width: 8px;
    }
    
    ::-webkit-scrollbar-track {
        background: var(--card-bg);
    }
    
    ::-webkit-scrollbar-thumb {
        background: #03fc35;
        border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
        background: #03c6fc;
    }
    
    /* Selection color */
    ::selection {
        background: rgba(248, 185, 52, 0.3);
        color: #fff;
    }
`;

// Inject styles into head
if (typeof document !== 'undefined') {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = customStyles;
    document.head.appendChild(styleSheet);
}

const CryptoLandingPage = () => {
    const navigate = useNavigate();
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const [openFaq, setOpenFaq] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Individual state for each form field (cleaner and faster)
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [walletAddress, setWalletAddress] = useState('');
    const [paymentScreenshot, setPaymentScreenshot] = useState(null);
    const [message, setMessage] = useState('');

    // File upload handler - simple version
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                alert('Please select an image file');
                e.target.value = '';
                return;
            }
            
            if (file.size > 10 * 1024 * 1024) {
                alert('File size must be less than 10MB');
                e.target.value = '';
                return;
            }
            
            setPaymentScreenshot(file);
        }
    };

    const handleContactSubmit = (e) => {
        e.preventDefault();
        
        // Get form data from DOM elements
        const formData = new FormData(e.target);
        const fullName = formData.get('fullName');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const walletAddress = formData.get('walletAddress');
        const message = formData.get('message');
        
        if (!fullName || !email || !phone || !walletAddress) {
            alert('Please fill in all required fields');
            return;
        }
        
        if (!paymentScreenshot) {
            alert('Please upload a payment screenshot');
            return;
        }

        alert(`Form Data:
Full Name: ${fullName}
Email: ${email}
Phone: ${phone}
Wallet Address: ${walletAddress}
Payment Screenshot: ${paymentScreenshot.name}
Message: ${message}`);
        
        // Reset form
        e.target.reset();
        setPaymentScreenshot(null);
        
        const fileInput = document.getElementById('paymentScreenshot');
        if (fileInput) fileInput.value = '';
    };

    const packages = [
        {
            id: 1,
            name: 'Demo Deal',
            price: '$50 -> 500 FLASH',
            // originalPrice: '$199',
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
            // originalPrice: '$100',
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
            // originalPrice: '$399',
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
            // originalPrice: '$799',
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
            // originalPrice: '$1299',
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
            // originalPrice: '$2499',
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
            // originalPrice: '$2499',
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
            // originalPrice: '$2499',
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
            // originalPrice: '$2499',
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

    const testimonials = [
        {
            name: 'Ali R.',
            role: 'Crypto Trader',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
            text: 'Super fast service and received exactly what was promised. Trustworthy and reliable!',
            rating: 5,
        },
        {
            name: 'Sarah M',
            role: 'Investment Manager',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
            text: 'I was skeptical at first, but I got my FLASH within 15 minutes. Highly recommended.',
            rating: 5,
        },
        {
            name: 'Hamza T',
            role: 'DeFi Enthusiast',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
            text: 'Great customer support. I messaged them on WhatsApp and they helped instantly.',
            rating: 5,
        },
        {
            name: 'Zainab K',
            role: 'Investment Manager',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
            text: 'The 10x FLASH really works. I’ve tried other services, but this one is by far the most professional.',
            rating: 5,
        },
        {
            name: 'Umar J',
            role: 'DeFi Enthusiast',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
            text: 'Smooth process and clear instructions. Got my FLASH in under 30 minutes!',
            rating: 5,
        },
         {
            name: 'Ayesha L',
            role: 'DeFi Enthusiast',
            image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face',
            text: 'I bought the $500 plan and everything went smoothly. Definitely worth it!',
            rating: 5,
        },
    ];

    const faqs = [
        {
            question: 'What is Flash?',
            answer:
                'Yes, it works on all exchanges that support USDT TRC20.',
        },
        {
            question: 'How long does verification take?',
            answer:
                'Usually within 30 minutes after admin approval.',
        },
        {
            question: 'Can I trust this service?',
            answer:
                ' We manually verify every transaction and offer support 24/7 on WhatsApp.',
        },
        {
            question: 'What is the validity of FLASH?',
            answer:
                'FLASH is valid for 180 days from the day of purchase.',
        },
        {
            question: 'Can I buy multiple plans?',
            answer:
                'Yes, you can purchase multiple plans according to your investment preference.',
        },

        {
            question: 'Is there any refund policy?',
            answer:
                'No refunds are offered once the transaction is confirmed and FLASH is delivered.',
        },
        {
            question: 'How do I contact support?',
            answer:
                'Click on the WhatsApp icon at the bottom right corner to reach us instantly.',
        },
        {
            question: 'What happens if I send USDT but don’t submit the form?',
            answer:
                'Your FLASH will not be processed until the payment info form is submitted and verified.',
        },
         {
            question: 'Can I use FLASH on gaming or gambling sites?',
            answer:
                'Yes, FLASH works on most platforms including online casinos and gambling websites that accept USDT TRC20.',
        },
        {
            question: 'Is FLASH accepted in casinos? ',
            answer:
                'Yes, FLASH can be used in casinos and gaming platforms that support USDT TRC20 deposits.',
        },
        {
            question: 'Which networks are supported for receiving FLASH? ',
            answer:
                'We support all major networks including TRC20, ERC20, BEP20, Polygon, and Solana.',
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const Header = () => (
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
                        background: 'linear-gradient(135deg, #03fc35 0%, #03c6fc 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontSize: '1.75rem',
                        letterSpacing: '-0.5px',
                    }}
                >
                    <Globe size={28} className="me-2" style={{ color: '#03fc35' }} />
                    FLASH
                </a>
                <button
                    className="navbar-toggler border-0"
                    type="button"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    style={{
                        background: 'rgba(248, 185, 52, 0.1)',
                        borderRadius: '8px',
                    }}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`} id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        {['Home', 'Packages', 'How It Works', 'Contact'].map((item, index) => (
                            <li key={index} className="nav-item mx-1">
                                <a
                                    className="nav-link position-relative px-3 py-2"
                                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    style={{
                                        color: '#03c6fc',
                                        fontWeight: '500',
                                        transition: 'all 0.3s ease',
                                        borderRadius: '8px',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.color = '#03fc35';
                                        e.target.style.background = 'rgba(248, 185, 52, 0.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.color = '#03c6fc';
                                        e.target.style.background = 'transparent';
                                    }}
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                        <li className="nav-item ms-3">
                            <button
                                className="btn px-4 py-2 fw-semibold"
                                style={{
                                    background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                                    border: 'none',
                                    borderRadius: '12px',
                                    color: '#000',
                                    fontSize: '14px',
                                    boxShadow: '0 4px 20px rgba(248, 185, 52, 0.3)',
                                    transition: 'all 0.3s ease',
                                }}
                                onClick={() => navigate('/admin/login')}
                                onMouseEnter={(e) => {
                                    e.target.style.transform = 'translateY(-2px)';
                                    e.target.style.boxShadow = '0 6px 25px rgba(248, 185, 52, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.boxShadow = '0 4px 20px rgba(248, 185, 52, 0.3)';
                                }}
                            >
                                Admin Login
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );

    const HeroSection = () => (
        <section
            id="home"
            className="hero-section d-flex align-items-center justify-content-center text-center text-white position-relative"
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #0C0C0C 0%, #1A1A1A 50%, #2D2D2D 100%)',
                overflow: 'hidden',
            }}
        >
            {/* Premium Animated Background Image */}
            <div
                className="position-absolute w-100 h-100"
                style={{
                    backgroundImage: 'url("data:image/png;base64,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")',
                    backgroundSize: 'contain',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    opacity: 1,
                    zIndex: 0,
                    animation: 'cryptoImageFloat 12s ease-in-out infinite',
                    transform: 'scale(0.8)',
                }}
            ></div>

            {/* Gently Moving Geometric Shapes */}
            <div className="position-absolute w-100 h-100" style={{ zIndex: 1 }}>
                {/* Floating Cubes */}
                <div
                    className="position-absolute"
                    style={{
                        top: '15%',
                        right: '10%',
                        width: '80px',
                        height: '80px',
                        background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(30, 231, 239, 0.08) 100%)',
                        transform: 'rotate(45deg)',
                        borderRadius: '15px',
                        boxShadow: '0 20px 40px rgba(79, 172, 254, 0.1)',
                        animation: 'gentleFloat 6s ease-in-out infinite',
                    }}
                ></div>

                <div
                    className="position-absolute"
                    style={{
                        bottom: '20%',
                        left: '8%',
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, rgba(248, 185, 52, 0.12) 0%, rgba(252, 212, 52, 0.08) 100%)',
                        borderRadius: '50%',
                        boxShadow: '0 15px 30px rgba(248, 185, 52, 0.15)',
                        animation: 'gentleFloat 8s ease-in-out infinite 1s',
                    }}
                ></div>

                <div
                    className="position-absolute"
                    style={{
                        top: '40%',
                        left: '20%',
                        width: '40px',
                        height: '40px',
                        background: 'linear-gradient(135deg, rgba(14, 203, 129, 0.1) 0%, rgba(79, 172, 254, 0.08) 100%)',
                        clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                        filter: 'drop-shadow(0 10px 20px rgba(14, 203, 129, 0.1))',
                        animation: 'gentleFloat 7s ease-in-out infinite 2s',
                    }}
                ></div>

                <div
                    className="position-absolute"
                    style={{
                        top: '70%',
                        right: '25%',
                        width: '50px',
                        height: '50px',
                        background: 'linear-gradient(45deg, rgba(30, 231, 239, 0.1) 0%, rgba(248, 185, 52, 0.08) 100%)',
                        transform: 'rotate(30deg)',
                        borderRadius: '10px',
                        boxShadow: '0 18px 35px rgba(30, 231, 239, 0.12)',
                        animation: 'gentleFloat 9s ease-in-out infinite 0.5s',
                    }}
                ></div>
            </div>

            {/* Infinite Moving Particle System with no delays */}
            <div className="position-absolute w-100 h-100" style={{ zIndex: 1 }}>
                {[...Array(24)].map((_, i) => (
                    <div
                        key={i}
                        className="position-absolute"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: `${2 + Math.random() * 6}px`,
                            height: `${2 + Math.random() * 6}px`,
                            background: i % 4 === 0
                                ? 'rgba(79, 172, 254, 0.6)'
                                : i % 4 === 1
                                    ? 'rgba(248, 185, 52, 0.6)'
                                    : i % 4 === 2
                                        ? 'rgba(14, 203, 129, 0.6)'
                                        : 'rgba(255, 255, 255, 0.4)',
                            borderRadius: '50%',
                            filter: 'blur(0.5px)',
                            animation: i % 4 === 0
                                ? `particleFloat ${2 + Math.random() * 2}s linear infinite`
                                : i % 4 === 1
                                    ? `particleFloatReverse ${1.5 + Math.random() * 2}s linear infinite`
                                    : i % 4 === 2
                                        ? `particleOrbit ${3 + Math.random() * 2}s linear infinite`
                                        : `particleWave ${2.5 + Math.random() * 1.5}s linear infinite`,
                            boxShadow: '0 0 6px currentColor',
                        }}
                    />
                ))}
            </div>

            {/* Advanced Grid Overlay */}
            <div
                className="position-absolute w-100 h-100"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(79, 172, 254, 0.04) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(79, 172, 254, 0.04) 1px, transparent 1px),
                        linear-gradient(rgba(248, 185, 52, 0.02) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(248, 185, 52, 0.02) 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px, 50px 50px, 25px 25px, 25px 25px',
                    backgroundPosition: '0 0, 0 0, 0 0, 0 0',
                    zIndex: 1,
                    animation: 'gridMove 15s linear infinite',
                }}
            ></div>

            {/* Crypto-themed Animations */}
            <style jsx>{`
                @keyframes cryptoImageFloat {
                    0%, 100% { 
                        transform: scale(0.8) translateY(0px) rotate(0deg);
                        opacity: 1;
                    }
                    25% { 
                        transform: scale(0.85) translateY(-15px) rotate(1deg);
                        opacity: 1;
                    }
                    50% { 
                        transform: scale(0.82) translateY(-8px) rotate(0deg);
                        opacity: 1;
                    }
                    75% { 
                        transform: scale(0.88) translateY(-20px) rotate(-1deg);
                        opacity: 1;
                    }
                }

                @keyframes cubeFloat {
                    0%, 100% { 
                        transform: rotate(45deg) translateY(0px) scale(1);
                        opacity: 0.1;
                    }
                    50% { 
                        transform: rotate(225deg) translateY(-30px) scale(1.1);
                        opacity: 0.15;
                    }
                }

                @keyframes circleFloat {
                    0%, 100% { 
                        transform: translateY(0px) scale(1);
                        opacity: 0.12;
                    }
                    50% { 
                        transform: translateY(-25px) scale(1.2);
                        opacity: 0.18;
                    }
                }

                @keyframes triangleFloat {
                    0%, 100% { 
                        transform: translateY(0px) rotate(0deg);
                        opacity: 0.1;
                    }
                    50% { 
                        transform: translateY(-35px) rotate(180deg);
                        opacity: 0.16;
                    }
                }

                @keyframes diamondFloat {
                    0%, 100% { 
                        transform: rotate(30deg) translateY(0px);
                        opacity: 0.1;
                    }
                    50% { 
                        transform: rotate(210deg) translateY(-28px);
                        opacity: 0.14;
                    }
                }

                @keyframes particleFloat {
                    0% { 
                        transform: translateY(100vh) scale(0);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                        transform: translateY(90vh) scale(1);
                    }
                    90% {
                        opacity: 1;
                        transform: translateY(-10vh) scale(1);
                    }
                    100% { 
                        transform: translateY(-20vh) scale(0);
                        opacity: 0;
                    }
                }

                @keyframes gridMove {
                    0% { 
                        background-position: 0 0, 0 0, 0 0, 0 0;
                    }
                    100% { 
                        background-position: 50px 50px, 50px 50px, 25px 25px, 25px 25px;
                    }
                }
            `}</style>

            <div className="container position-relative pt-5" style={{ zIndex: 2, maxWidth: '1430px' }}>
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-12 text-lg-start text-center">
                        <div className="mb-4">
                            <span
                                className="badge px-4 py-2 mb-4"
                                style={{
                                    background: 'rgba(248, 185, 52, 0.1)',
                                    color: '#F8B952',
                                    border: '1px solid rgba(248, 185, 52, 0.2)',
                                    borderRadius: '50px',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                }}
                            >
                                🚀 New Flash Technology Available
                            </span>
                        </div>
                        <h1
                            className="display-2 fw-bold mb-4"
                            style={{
                                color: '#FFFFFF',
                                lineHeight: '1.1',
                                letterSpacing: '-2px',
                                textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                            }}
                        >
                          Buy Flash  
                            <br />
                            <span
                                style={{
                                    background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                              USDT Instantly —
                            </span>
                            <br />
                            <span style={{ color: '#0ECB81' }}>Up to 10x Boost!</span>
                        </h1>
                        <p className="lead mb-5" style={{ color: '#B7BDC6', fontSize: '18px', lineHeight: '1.6' }}>
                            Get high-volume Flash USDT delivered straight to your wallet. Trusted by 100+ clients globally. Fast, secure, and fully exchange-compatible.
                        </p>

                        {/* Statistics */}
                        <div className="row mb-5 text-center text-lg-start">
                            <div className="col-4">
                                <div className="stat-item">
                                    <h3 className="fw-bold mb-1" style={{ color: '#F8B952', fontSize: '2rem' }}>$2.5B+</h3>
                                    <small style={{ color: '#848E9C' }}>Total Volume</small>
                                </div>
                            </div>
                            <div className="col-4">
                                <div className="stat-item">
                                    <h3 className="fw-bold mb-1" style={{ color: '#0ECB81', fontSize: '2rem' }}>50K+</h3>
                                    <small style={{ color: '#848E9C' }}>Active Users</small>
                                </div>
                            </div>
                            <div className="col-4">
                                <div className="stat-item">
                                    <h3 className="fw-bold mb-1" style={{ color: '#F7931A', fontSize: '2rem' }}>99.9%</h3>
                                    <small style={{ color: '#848E9C' }}>Uptime</small>
                                </div>
                            </div>
                        </div>

                        <div className="d-flex gap-3 justify-content-lg-start justify-content-center flex-wrap">
                            <button
    className="btn btn-lg px-5 py-3 fw-semibold"
    style={{
        background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
        border: 'none',
        borderRadius: '12px',
        color: '#000',
        fontSize: '16px',
        boxShadow: '0 8px 32px rgba(248, 185, 52, 0.3)',
        transition: 'all 0.3s ease',
    }}
    onClick={() => {
        const section = document.getElementById('packages');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }}
    onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = '0 12px 40px rgba(248, 185, 52, 0.4)';
    }}
    onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = '0 8px 32px rgba(248, 185, 52, 0.3)';
    }}
>
    Buy Flash now
    <ArrowRight size={20} className="ms-2" />
</button>
                           
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 mt-5 mt-lg-0">
                        <div className="position-relative d-flex justify-content-center">
                            {/* Crypto Machine Image */}
                            <img
                                src={heroImage}
                                alt="Crypto Machine"
                                className="img-fluid"
                                style={{
                                    maxWidth: "90%",
                                    filter: "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4))",
                                }}
                            />


                        </div>
                    </div>
                </div>
            </div>
        </section>
    );

    const PackagesSection = () => (
        <section
            id="packages"
            className="py-5"
            style={{
                background: 'linear-gradient(135deg, #0C0C0C 0%, #1A1A1A 100%)',
                minHeight: '100vh',
                position: 'relative',
            }}
        >
            {/* Background elements */}
            <div
                className="position-absolute w-100 h-100"
                style={{
                    background: `
                        radial-gradient(circle at 25% 25%, rgba(248, 185, 52, 0.03) 0%, transparent 50%),
                        radial-gradient(circle at 75% 75%, rgba(14, 203, 129, 0.03) 0%, transparent 50%)
                    `,
                    zIndex: 1,
                }}
            ></div>

            <div className="container position-relative" style={{ zIndex: 2, maxWidth: '1430px' }}>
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
                            TRADING PACKAGES
                        </span>
                    </div>
                    <h2 className="display-4 fw-bold text-white mb-4" style={{ letterSpacing: '-1px' }}>
                        FLASH  {' '}
                        <span
                            style={{
                                background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            Deal Tiers
                        </span>
                    </h2>
                    <p className="lead" style={{ color: '#B7BDC6', maxWidth: '600px', margin: '0 auto' }}>
                        Professional-grade Deal Tiers packages designed for every level of trader
                    </p>
                </div>

                {/* Packages Grid */}
                <div className="row g-4">
                    {packages.map((pkg, index) => {
                        // Define unique background styles for each package
                        const getPackageBackground = (packageIndex, isPopular) => {
                            const backgrounds = [
                                // Starter - Blue gradient with subtle patterns
                                {
                                    background: 'linear-gradient(135deg, rgb(12, 12, 12) 0%, rgb(26, 26, 46) 100%)',
                                    border: '1px solid rgba(0, 0, 0, 0.15)',
                                    boxShadow: '0 10px 40px rgba(79, 172, 254, 0.1)',
                                    
                                },
                                // Professional - Gold gradient with premium feel (Popular)
                                {
                                    background: 'linear-gradient(135deg, rgb(12, 12, 12) 0%, rgb(26, 26, 46) 100%)',
                                    border: '2px solid rgba(248, 185, 52, 0.3)',
                                    boxShadow: '0 25px 60px rgba(248, 185, 52, 0.25), inset 0 1px 0 rgba(248, 185, 52, 0.1)',
                                    
                                },
                                // Enterprise - Green gradient with tech elements
                                {
                                    background: 'linear-gradient(135deg, rgb(12, 12, 12) 0%, rgb(26, 26, 46) 100%)',
                                    border: '1px solid rgba(14, 203, 129, 0.18)',
                                    boxShadow: '0 10px 40px rgba(14, 203, 129, 0.12)',
                                   
                                }
                            ];
                            return backgrounds[packageIndex] || backgrounds[0];
                        };

                        const packageStyle = getPackageBackground(index, pkg.popular);

                        return (
                        <div key={pkg.id} className="col-lg-4 col-md-6 col-sm-12">
                            <div
                                className="card border-0 position-relative overflow-hidden d-flex flex-column h-100"
                                style={{
                                    background: packageStyle.background,
                                    backdropFilter: 'blur(20px)',
                                    borderRadius: '16px',
                                    transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                                    border: packageStyle.border,
                                    boxShadow: packageStyle.boxShadow,
                                    transform: pkg.popular ? 'scale(1)' : 'scale(1)',
                                    height: '550px',
                                }}
                                onMouseEnter={(e) => {
                                    if (!pkg.popular) {
                                        e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                                        e.currentTarget.style.boxShadow = index === 0 
                                            ? '0 25px 60px rgba(79, 172, 254, 0.2)'
                                            : index === 2 
                                                ? '0 25px 60px rgba(14, 203, 129, 0.2)'
                                                : '0 25px 60px rgba(248, 185, 52, 0.15)';
                                        e.currentTarget.style.borderColor = index === 0 
                                            ? 'rgba(79, 172, 254, 0.4)'
                                            : index === 2
                                                ? 'rgba(14, 203, 129, 0.4)'
                                                : 'rgba(248, 185, 52, 0.4)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!pkg.popular) {
                                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                        e.currentTarget.style.boxShadow = packageStyle.boxShadow;
                                        e.currentTarget.style.borderColor = packageStyle.border.includes('rgba') 
                                            ? packageStyle.border.split('solid ')[1]
                                            : 'rgba(255, 255, 255, 0.08)';
                                    }
                                }}
                            >
                                {/* Render unique background elements for each package */}
                                {packageStyle.extraElements}

                                {pkg.popular && (
                                    <>
                                        <div className="position-absolute top-0 start-50 translate-middle-x">
                                            <span
                                                className="badge px-3 py-2 fw-semibold"
                                                style={{
                                                    background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                                                    borderRadius: '12px',
                                                    fontSize: '12px',
                                                    color: '#000',
                                                    marginTop: '10px',
                                                }}
                                            >
                                                🔥 MOST POPULAR
                                            </span>
                                        </div>
                                        <div
                                            className="position-absolute top-0 start-0 w-100 h-100"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(248, 185, 52, 0.05) 0%, transparent 100%)',
                                                borderRadius: '16px',
                                                animation: 'pulse 2s infinite',
                                            }}
                                        ></div>
                                    </>
                                )}

                                <div className="card-body p-4 text-center text-white position-relative d-flex flex-column" style={{ height: '100%' }}>
                                    <div className="mb-3">
                                        <div
                                            style={{
                                                width: '70px',
                                                height: '70px',
                                                background: pkg.color,
                                                borderRadius: '18px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                margin: '0 auto',
                                                fontSize: '1.3rem',
                                                fontWeight: 'bold',
                                                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                                            }}
                                        >
                                            {pkg.multiplier}
                                        </div>
                                    </div>

                                    <h5 className="fw-bold mb-3" style={{ color: '#fff', fontSize: '1.1rem' }}>{pkg.name}</h5>

                                    <div className="mb-3">
                                        <div className="d-flex align-items-center justify-content-center mb-1">
                                            <span
                                                className="text-decoration-line-through me-2"
                                                style={{ color: '#f5f5f5', fontSize: '13px' }}
                                            >
                                                {pkg.originalPrice}
                                            </span>
                                            <span
                                                className="badge"
                                                style={{
                                                    background: '#fff',
                                                    color:"#111",
                                                    fontSize: '10px',
                                                    padding: '3px 6px',
                                                }}
                                            >
                                                SAVE 25%
                                            </span>
                                        </div>
                                        <div className="h4 fw-bold mb-1" style={{ color: '#fff' }}>
                                            {pkg.price}
                                        </div>
                                        <small style={{ color: '#f5f5f5' }}>per package</small>
                                    </div>

                                    <div className="flex-grow-1 mb-3">
                                        <ul className="list-unstyled text-start" style={{ fontSize: '13px' }}>
                                            {pkg.features.map((feature, fIndex) => (
                                                <li key={fIndex} className="mb-2 d-flex align-items-center">
                                                    <div
                                                        style={{
                                                            width: '16px',
                                                            height: '16px',
                                                            background: '#333',
                                                            borderRadius: '50%',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            marginRight: '10px',
                                                            marginTop: '2px',
                                                            flexShrink: 0,
                                                        }}
                                                    >
                                                        <Check size={10} className="text-white" />
                                                    </div>
                                                    <span style={{ color: '#fff', lineHeight: '1.3' }}>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="mt-auto">
                                        <button
                                            className="btn w-100 py-3 fw-semibold d-flex align-items-center justify-content-center"
                                            style={{
                                                background: pkg.popular
                                                    ? '#fff'
                                                    : '#fff',
                                                border: pkg.popular
                                                    ? 'none'
                                                    : '1px solid #f6f6f6',
                                                borderRadius: '12px',
                                                color: pkg.popular ? 'blue' : 'blue',
                                                fontSize: '16px',
                                                transition: 'all 0.3s ease',
                                                height: '48px',
                                                minHeight: '48px',
                                            }}
                                            onClick={() => {
                                                navigate(`/package/${pkg.id}`);
                                            }}
                                            onMouseEnter={(e) => {
                                                if (!pkg.popular) {
                                                    e.target.style.background = '#fff';
                                                    e.target.style.color = 'blue';
                                                    e.target.style.border = 'none';
                                                    e.target.style.transform = 'translateY(-2px)';
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                if (!pkg.popular) {
                                                    e.target.style.background = '#fff';
                                                    e.target.style.color = 'blue';
                                                    e.target.style.border = '1px solid #f6f6f6';
                                                    e.target.style.transform = 'translateY(0)';
                                                }
                                            }}
                                        >
                                            <span>{pkg.popular ? 'Buy Flash Now' : 'Buy Flash Now'}</span>
                                            <ArrowRight size={16} className="ms-2" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        );
                    })}
                </div>

                {/* Trust indicators */}
                <div className="text-center mt-5">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div
                                className="card border-0 p-4"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.02)',
                                    borderRadius: '16px',
                                    border: '1px solid rgba(248, 185, 52, 0.1)',
                                }}
                            >
                                <div className="row text-center">
                                    <div className="col-md-4 mb-3 mb-md-0">
                                        <Shield size={24} className="mb-2" style={{ color: '#0ECB81' }} />
                                        <div className="fw-semibold text-white">Bank-Level Security</div>
                                        <small style={{ color: '#848E9C' }}>256-bit SSL encryption</small>
                                    </div>
                                    <div className="col-md-4 mb-3 mb-md-0">
                                        <Zap size={24} className="mb-2" style={{ color: '#F8B952' }} />
                                        <div className="fw-semibold text-white">Instant Processing</div>
                                        <small style={{ color: '#848E9C' }}>Under 5 minutes</small>
                                    </div>
                                    <div className="col-md-4">
                                        <Users size={24} className="mb-2" style={{ color: '#F7931A' }} />
                                        <div className="fw-semibold text-white">24/7 Support</div>
                                        <small style={{ color: '#848E9C' }}>Expert assistance</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );

    const HowItWorksSection = () => (
        <section
            id="how-it-works"
            className="py-5"
            style={{
                background: 'linear-gradient(135deg, #161A1E 0%, #1E2329 100%)',
                position: 'relative',
            }}
        >
            {/* Background pattern */}
            <div
                className="position-absolute w-100 h-100"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(248, 185, 52, 0.02) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(248, 185, 52, 0.02) 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px',
                    zIndex: 1,
                }}
            ></div>

            <div className="container position-relative" style={{ zIndex: 2, maxWidth: '1430px' }}>
                <div className="text-center mb-5">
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
                            HOW IT WORKS
                        </span>
                    </div>
                    <h2 className="display-4 fw-bold text-white mb-4" style={{ letterSpacing: '-1px' }}>
                        Buy Flash in{' '}
                        <span
                            style={{
                                background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            4 Simple Steps
                        </span>
                    </h2>
                    <p className="lead" style={{ color: '#B7BDC6', maxWidth: '600px', margin: '0 auto' }}>
                        Professional crypto trading made simple and accessible for everyone
                    </p>
                </div>
                <div className="row g-4">
                    {[
                        {
                            icon: CreditCard,
                            title: 'Select a Plan',
                            desc: 'Choose from our range of trading packages that match your investment goals and risk tolerance',
                            color: '#F8B952',
                            bgColor: 'rgba(248, 185, 52, 0.1)'
                        },
                        {
                            icon: Wallet,
                            title: 'Send USDT to Our Wallet',
                            desc: 'Transfer your USDT to our secure wallet address provided after plan selection',
                            color: '#0ECB81',
                            bgColor: 'rgba(14, 203, 129, 0.1)'
                        },
                        {
                            icon: Upload,
                            title: 'Submit Payment Info',
                            desc: 'Upload your transaction hash and payment proof for verification and processing',
                            color: '#F7931A',
                            bgColor: 'rgba(247, 147, 26, 0.1)'
                        },
                        {
                            icon: Clock,
                            title: 'Get FLASH within minutes (after admin approval)',
                            desc: 'Receive your FLASH tokens directly to your wallet after admin verification and approval',
                            color: '#4FACFE',
                            bgColor: 'rgba(79, 172, 254, 0.1)'
                        },
                    ].map((step, index) => (
                        <div key={index} className="col-lg-3 col-md-6 col-sm-12">
                            <div
                                className="text-center h-100"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.02)',
                                    borderRadius: '16px',
                                    padding: '2rem 1.5rem',
                                    border: '1px solid rgba(255, 255, 255, 0.05)',
                                    transition: 'all 0.4s ease',
                                    position: 'relative',
                                    overflow: 'hidden',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-8px)';
                                    e.currentTarget.style.background = step.bgColor;
                                    e.currentTarget.style.borderColor = step.color + '40';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                                }}
                            >
                                {/* Step number badge */}
                                <div
                                    className="position-absolute"
                                    style={{
                                        top: '20px',
                                        right: '20px',
                                        width: '32px',
                                        height: '32px',
                                        background: step.color,
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#000',
                                        fontSize: '14px',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    {index + 1}
                                </div>

                                <div
                                    className="mb-4"
                                    style={{
                                        width: '80px',
                                        height: '80px',
                                        background: `linear-gradient(135deg, ${step.color}20 0%, ${step.color}10 100%)`,
                                        borderRadius: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto',
                                        border: `2px solid ${step.color}30`,
                                    }}
                                >
                                    <step.icon size={32} style={{ color: step.color }} />
                                </div>
                                <h5 className="text-white fw-bold mb-3">{step.title}</h5>
                                <p style={{ color: '#B7BDC6', fontSize: '14px', lineHeight: '1.6' }}>
                                    {step.desc}
                                </p>

                                {/* Connection line (except for last item) */}
                                {index < 3 && (
                                    <div
                                        className="position-absolute d-none d-lg-block"
                                        style={{
                                            top: '50%',
                                            right: '-30px',
                                            width: '60px',
                                            height: '2px',
                                            background: `linear-gradient(90deg, ${step.color}60 0%, transparent 100%)`,
                                            transform: 'translateY(-50%)',
                                            zIndex: 1,
                                        }}
                                    >
                                        <div
                                            style={{
                                                position: 'absolute',
                                                right: '0',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                width: '8px',
                                                height: '8px',
                                                background: step.color,
                                                borderRadius: '50%',
                                            }}
                                        ></div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action */}
                <div className="text-center mt-5">
                    <div className="row justify-content-center">
                        <div className="col-lg-6">
                            <div
                                className="card border-0 p-4"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(248, 185, 52, 0.05) 0%, rgba(14, 203, 129, 0.05) 100%)',
                                    borderRadius: '16px',
                                    border: '1px solid rgba(248, 185, 52, 0.1)',
                                }}
                            >
                                <h4 className="text-white fw-bold mb-3">Ready to Get Started?</h4>
                                <p className="mb-4" style={{ color: '#B7BDC6' }}>
                                    Join thousands of successful traders and start multiplying your crypto portfolio today.
                                </p>
                                <button
                                    className="btn btn-lg px-5 py-3 fw-semibold"
                                    style={{
                                        background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                                        border: 'none',
                                        borderRadius: '12px',
                                        color: '#000',
                                        fontSize: '16px',
                                        boxShadow: '0 8px 32px rgba(248, 185, 52, 0.3)',
                                        transition: 'all 0.3s ease',
                                    }}
                                     onClick={() => {
        const section = document.getElementById('packages');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 12px 40px rgba(248, 185, 52, 0.4)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = '0 8px 32px rgba(248, 185, 52, 0.3)';
                                    }}
                                >
                                    Start Your Journey
                                    <ArrowRight size={20} className="ms-2" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );

    const TestimonialsSection = () => (
        <section
            className="py-5 position-relative overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #0c0c0c 0%, #1a0d2e 25%, #2d1b69 50%, #1e3c72 75%, #0f0f23 100%)',
                minHeight: '100vh',
            }}
        >
            {/* Animated Particle Background */}
            <div className="position-absolute w-100 h-100">
                {[...Array(12)].map((_, i) => (
                    <div
                        key={i}
                        className="position-absolute"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: `${20 + Math.random() * 40}px`,
                            height: `${20 + Math.random() * 40}px`,
                            background: `radial-gradient(circle, ${i % 3 === 0 ? 'rgba(79, 172, 254, 0.1)' :
                                i % 3 === 1 ? 'rgba(0, 242, 254, 0.1)' :
                                    'rgba(138, 43, 226, 0.1)'
                                } 0%, transparent 70%)`,
                            borderRadius: '50%',
                            animation: `float ${4 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 2}s`,
                            filter: 'blur(1px)',
                        }}
                    />
                ))}
            </div>

            {/* Geometric Patterns */}
            <div className="position-absolute w-100 h-100">
                <div
                    className="position-absolute"
                    style={{
                        top: '20%',
                        left: '5%',
                        width: '100px',
                        height: '100px',
                        background: 'linear-gradient(45deg, transparent 30%, rgba(79, 172, 254, 0.05) 50%, transparent 70%)',
                        transform: 'rotate(45deg)',
                        animation: 'spin 20s linear infinite',
                    }}
                />
                <div
                    className="position-absolute"
                    style={{
                        bottom: '30%',
                        right: '10%',
                        width: '80px',
                        height: '80px',
                        background: 'linear-gradient(45deg, transparent 30%, rgba(0, 242, 254, 0.05) 50%, transparent 70%)',
                        transform: 'rotate(-45deg)',
                        animation: 'spin 15s linear infinite reverse',
                    }}
                />
            </div>

            <div className="container position-relative" style={{ maxWidth: '1430px' }}>
                {/* Enhanced Header */}
                <div className="text-center mb-5">
                    <div className="mb-4 position-relative">
                        <div
                            className="position-absolute top-50 start-50 translate-middle"
                            style={{
                                width: '200px',
                                height: '40px',
                                background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)',
                                borderRadius: '50px',
                                filter: 'blur(20px)',
                            }}
                        />
                        <span
                            className="badge px-5 py-3 position-relative"
                            style={{
                                background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.15) 0%, rgba(0, 242, 254, 0.15) 100%)',
                                border: '2px solid transparent',
                                borderRadius: '50px',
                                backgroundClip: 'padding-box',
                                color: '#4facfe',
                                fontSize: '1rem',
                                fontWeight: '600',
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                boxShadow: '0 10px 30px rgba(79, 172, 254, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            ✨ Client Stories ✨
                        </span>
                    </div>

                    <h2
                        className="display-2 fw-bold mb-4 position-relative"
                        style={{
                            background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 25%, #e0e0e0 50%, #ffffff 75%, #f5f5f5 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            lineHeight: '1.1',
                            textShadow: '0 0 50px rgba(255, 255, 255, 0.1)',
                        }}
                    >
                        Voices of{' '}
                        <div className="d-inline-block position-relative">
                            <span
                                style={{
                                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 25%, #9c27b0 50%, #e91e63 75%, #4facfe 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundSize: '200% 200%',
                                    animation: 'gradientShift 4s ease infinite',
                                }}
                            >
                                Excellence
                            </span>
                            <div
                                className="position-absolute"
                                style={{
                                    bottom: '-10px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: '100%',
                                    height: '4px',
                                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                    borderRadius: '2px',
                                    animation: 'pulse 2s ease-in-out infinite',
                                }}
                            />
                        </div>
                    </h2>

                    <p
                        className="fs-4 mb-0 position-relative"
                        style={{
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.6) 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            maxWidth: '600px',
                            margin: '0 auto',
                            lineHeight: '1.6',
                        }}
                    >
                        Discover the transformative journeys of those who dared to dream big
                    </p>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-11">
                        <div className="position-relative">
                            {/* Revolutionary Testimonial Card */}
                            <div
                                className="position-relative overflow-hidden"
                                style={{
                                    borderRadius: '40px',
                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.1) 100%)',
                                    backdropFilter: 'blur(25px)',
                                    border: '2px solid transparent',
                                    backgroundClip: 'padding-box',
                                    boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                                    minHeight: '500px',
                                }}
                            >
                                {/* Dynamic Background Animation */}
                                <div
                                    className="position-absolute w-100 h-100"
                                    style={{
                                        background: 'conic-gradient(from 0deg at 50% 50%, rgba(79, 172, 254, 0.05) 0deg, rgba(0, 242, 254, 0.05) 90deg, rgba(138, 43, 226, 0.05) 180deg, rgba(79, 172, 254, 0.05) 270deg, rgba(0, 242, 254, 0.05) 360deg)',
                                        animation: 'rotate 15s linear infinite',
                                        borderRadius: '40px',
                                    }}
                                />

                                <div className="card-body p-5 d-flex flex-column justify-content-center position-relative" style={{ minHeight: '500px' }}>
                                    {/* Enhanced Profile Section */}
                                    <div className="position-relative mb-5 d-flex justify-content-center">
                                        <div className="position-relative">
                                            <div
                                                className="position-absolute top-50 start-50 translate-middle"
                                                style={{
                                                    width: '140px',
                                                    height: '140px',
                                                    background: 'conic-gradient(from 0deg, #4facfe 0%, #00f2fe 25%, #9c27b0 50%, #e91e63 75%, #4facfe 100%)',
                                                    borderRadius: '50%',
                                                    filter: 'blur(15px)',
                                                    opacity: '0.4',
                                                    animation: 'rotate 8s linear infinite',
                                                }}
                                            />
                                            <div
                                                className="position-absolute top-50 start-50 translate-middle"
                                                style={{
                                                    width: '110px',
                                                    height: '110px',
                                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.05) 100%)',
                                                    borderRadius: '50%',
                                                    backdropFilter: 'blur(10px)',
                                                    border: '1px solid rgba(255, 255, 255, 0.3)',
                                                }}
                                            />
                                            <img
                                                src={testimonials[currentTestimonial].image}
                                                alt={testimonials[currentTestimonial].name}
                                                className="rounded-circle position-relative d-block mx-auto"
                                                style={{
                                                    width: '100px',
                                                    height: '100px',
                                                    objectFit: 'cover',
                                                    border: '4px solid rgba(255, 255, 255, 0.3)',
                                                    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(79, 172, 254, 0.3)',
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Animated Star Rating */}
                                    <div className="mb-5 text-center">
                                        {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                                            <span
                                                key={i}
                                                className="me-2"
                                                style={{
                                                    fontSize: '1.5rem',
                                                    background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
                                                    WebkitBackgroundClip: 'text',
                                                    WebkitTextFillColor: 'transparent',
                                                    filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.6))',
                                                    animation: `starGlow 2s ease-in-out infinite ${i * 0.2}s`,
                                                }}
                                            >
                                                ★
                                            </span>
                                        ))}
                                    </div>

                                    {/* Enhanced Quote */}
                                    <div className="mb-5 text-center">
                                        <div
                                            className="position-relative d-inline-block mb-3"
                                            style={{
                                                fontSize: '6rem',
                                                background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.3) 0%, rgba(0, 242, 254, 0.3) 100%)',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                                lineHeight: '1',
                                                filter: 'drop-shadow(0 0 20px rgba(79, 172, 254, 0.3))',
                                            }}
                                        >
                                            "
                                        </div>
                                        <p
                                            className="fs-3 mb-0 position-relative"
                                            style={{
                                                background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 50%, #ffffff 100%)',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                                fontStyle: 'italic',
                                                fontWeight: '300',
                                                lineHeight: '1.7',
                                                maxWidth: '700px',
                                                margin: '0 auto',
                                                textShadow: '0 0 30px rgba(255, 255, 255, 0.1)',
                                            }}
                                        >
                                            {testimonials[currentTestimonial].text}
                                        </p>
                                    </div>

                                    {/* Enhanced Client Info */}
                                    <div className="text-center">
                                        <h4
                                            className="fw-bold mb-2"
                                            style={{
                                                background: 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 50%, #ffffff 100%)',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                                fontSize: '1.5rem',
                                            }}
                                        >
                                            {testimonials[currentTestimonial].name}
                                        </h4>
                                        <p
                                            className="mb-0"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.8) 0%, rgba(0, 242, 254, 0.8) 100%)',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                                fontSize: '1.1rem',
                                                fontWeight: '500',
                                            }}
                                        >
                                            {testimonials[currentTestimonial].role}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Revolutionary Navigation Buttons */}
                            <button
                                className="btn position-absolute top-50 start-0 translate-middle-y"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.08) 100%)',
                                    backdropFilter: 'blur(15px)',
                                    border: '2px solid rgba(79, 172, 254, 0.3)',
                                    borderRadius: '50%',
                                    width: '70px',
                                    height: '70px',
                                    marginLeft: '-35px',
                                    color: '#4facfe',
                                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.3), 0 0 20px rgba(79, 172, 254, 0.2)',
                                }}
                                onClick={() => setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                                onMouseEnter={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
                                    e.target.style.color = '#fff';
                                    e.target.style.transform = 'translateY(-50%) scale(1.15) rotate(-5deg)';
                                    e.target.style.boxShadow = '0 20px 40px rgba(79, 172, 254, 0.4), 0 0 30px rgba(79, 172, 254, 0.6)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.08) 100%)';
                                    e.target.style.color = '#4facfe';
                                    e.target.style.transform = 'translateY(-50%) scale(1) rotate(0deg)';
                                    e.target.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3), 0 0 20px rgba(79, 172, 254, 0.2)';
                                }}
                            >
                                <ChevronLeft size={28} />
                            </button>

                            <button
                                className="btn position-absolute top-50 end-0 translate-middle-y"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.08) 100%)',
                                    backdropFilter: 'blur(15px)',
                                    border: '2px solid rgba(79, 172, 254, 0.3)',
                                    borderRadius: '50%',
                                    width: '70px',
                                    height: '70px',
                                    marginRight: '-35px',
                                    color: '#4facfe',
                                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.3), 0 0 20px rgba(79, 172, 254, 0.2)',
                                }}
                                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                                onMouseEnter={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
                                    e.target.style.color = '#fff';
                                    e.target.style.transform = 'translateY(-50%) scale(1.15) rotate(5deg)';
                                    e.target.style.boxShadow = '0 20px 40px rgba(79, 172, 254, 0.4), 0 0 30px rgba(79, 172, 254, 0.6)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.08) 100%)';
                                    e.target.style.color = '#4facfe';
                                    e.target.style.transform = 'translateY(-50%) scale(1) rotate(0deg)';
                                    e.target.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3), 0 0 20px rgba(79, 172, 254, 0.2)';
                                }}
                            >
                                <ChevronRight size={28} />
                            </button>
                        </div>

                        {/* Enhanced Testimonial Indicators */}
                        <div className="text-center mt-5">
                            <div className="d-inline-flex gap-3 p-3 rounded-pill" style={{
                                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}>
                                {testimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        className="btn p-0 position-relative"
                                        style={{
                                            width: '16px',
                                            height: '16px',
                                            borderRadius: '50%',
                                            border: 'none',
                                            background: index === currentTestimonial
                                                ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                                                : 'rgba(255, 255, 255, 0.3)',
                                            transition: 'all 0.4s ease',
                                            boxShadow: index === currentTestimonial
                                                ? '0 0 15px rgba(79, 172, 254, 0.8), 0 0 30px rgba(79, 172, 254, 0.4)'
                                                : 'none',
                                        }}
                                        onClick={() => setCurrentTestimonial(index)}
                                        onMouseEnter={(e) => {
                                            if (index !== currentTestimonial) {
                                                e.target.style.background = 'rgba(255, 255, 255, 0.6)';
                                                e.target.style.transform = 'scale(1.2)';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (index !== currentTestimonial) {
                                                e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                                                e.target.style.transform = 'scale(1)';
                                            }
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced CSS Animations */}
            <style jsx>{`
            @keyframes float {
                0%, 100% { transform: translateY(0px) rotate(0deg); }
                50% { transform: translateY(-25px) rotate(180deg); }
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            @keyframes rotate {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            @keyframes gradientShift {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
            
            @keyframes pulse {
                0%, 100% { opacity: 1; transform: translateX(-50%) scaleX(1); }
                50% { opacity: 0.7; transform: translateX(-50%) scaleX(1.1); }
            }
            
            @keyframes starGlow {
                0%, 100% { filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.6)) scale(1); }
                50% { filter: drop-shadow(0 0 15px rgba(255, 215, 0, 0.9)) scale(1.1); }
            }
        `}</style>
        </section>
    );
    const FAQSection = () => (
        <section
            className="py-5 position-relative overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #0c0c0c 0%, #1a0d2e 25%, #2d1b69 50%, #1e3c72 75%, #0f0f23 100%)',
                minHeight: '100vh',
            }}
        >
            {/* Animated Background Elements */}
            <div className="position-absolute w-100 h-100">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="position-absolute"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: `${15 + Math.random() * 30}px`,
                            height: `${15 + Math.random() * 30}px`,
                            background: `radial-gradient(circle, ${i % 4 === 0 ? 'rgba(79, 172, 254, 0.08)' :
                                i % 4 === 1 ? 'rgba(0, 242, 254, 0.08)' :
                                    i % 4 === 2 ? 'rgba(138, 43, 226, 0.08)' :
                                        'rgba(248, 185, 52, 0.08)'
                                } 0%, transparent 70%)`,
                            borderRadius: '50%',
                            animation: `faqFloat ${5 + Math.random() * 5}s ease-in-out infinite ${Math.random() * 2}s`,
                            filter: 'blur(2px)',
                        }}
                    />
                ))}
            </div>

            {/* Geometric Background Shapes */}
            <div className="position-absolute w-100 h-100">
                <div
                    className="position-absolute"
                    style={{
                        top: '15%',
                        right: '10%',
                        width: '120px',
                        height: '120px',
                        background: 'linear-gradient(45deg, transparent 30%, rgba(79, 172, 254, 0.03) 50%, transparent 70%)',
                        transform: 'rotate(45deg)',
                        animation: 'faqSpin 25s linear infinite',
                        borderRadius: '20px',
                    }}
                />
                <div
                    className="position-absolute"
                    style={{
                        bottom: '20%',
                        left: '8%',
                        width: '90px',
                        height: '90px',
                        background: 'linear-gradient(45deg, transparent 30%, rgba(0, 242, 254, 0.03) 50%, transparent 70%)',
                        transform: 'rotate(-45deg)',
                        animation: 'faqSpin 20s linear infinite reverse',
                        borderRadius: '50%',
                    }}
                />
            </div>

            <div className="container position-relative" style={{ maxWidth: '1430px' }}>
                {/* Enhanced Header */}
                <div className="text-center mb-5">
                    <div className="mb-4 position-relative">
                        <div
                            className="position-absolute top-50 start-50 translate-middle"
                            style={{
                                width: '220px',
                                height: '50px',
                                background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)',
                                borderRadius: '50px',
                                filter: 'blur(25px)',
                            }}
                        />
                        <span
                            className="badge px-5 py-3 position-relative"
                            style={{
                                background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.2) 0%, rgba(0, 242, 254, 0.2) 100%)',
                                border: '2px solid transparent',
                                borderRadius: '50px',
                                backgroundClip: 'padding-box',
                                color: '#4facfe',
                                fontSize: '1.1rem',
                                fontWeight: '700',
                                textTransform: 'uppercase',
                                letterSpacing: '3px',
                                boxShadow: '0 15px 35px rgba(79, 172, 254, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                                animation: 'faqBadgePulse 3s ease-in-out infinite',
                            }}
                        >
                            ❓ FAQ Section ❓
                        </span>
                    </div>

                    <h2
                        className="display-2 fw-bold mb-4 position-relative"
                        style={{
                            background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 25%, #e0e0e0 50%, #ffffff 75%, #f5f5f5 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            lineHeight: '1.1',
                            textShadow: '0 0 50px rgba(255, 255, 255, 0.1)',
                        }}
                    >
                        Frequently Asked{' '}
                        <div className="d-inline-block position-relative">
                            <span
                                style={{
                                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 25%, #9c27b0 50%, #e91e63 75%, #4facfe 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundSize: '200% 200%',
                                    animation: 'faqGradientShift 4s ease infinite',
                                }}
                            >
                                Questions
                            </span>
                            <div
                                className="position-absolute"
                                style={{
                                    bottom: '-10px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: '100%',
                                    height: '4px',
                                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                    borderRadius: '2px',
                                    animation: 'faqUnderlinePulse 2s ease-in-out infinite',
                                }}
                            />
                        </div>
                    </h2>

                    <p
                        className="fs-4 mb-0 position-relative"
                        style={{
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.6) 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            maxWidth: '700px',
                            margin: '0 auto',
                            lineHeight: '1.6',
                        }}
                    >
                        Find answers to the most common questions about our crypto platform
                    </p>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-9">
                        <div className="accordion" id="faqAccordion">
                            {faqs.map((faq, index) => (
                                <div
                                    key={index}
                                    className="accordion-item mb-4 position-relative"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.04) 100%)',
                                        border: '2px solid transparent',
                                        borderRadius: '25px',
                                        overflow: 'hidden',
                                        backdropFilter: 'blur(20px)',
                                        boxShadow: openFaq === index
                                            ? '0 25px 50px rgba(79, 172, 254, 0.2), 0 0 30px rgba(79, 172, 254, 0.1)'
                                            : '0 15px 35px rgba(0, 0, 0, 0.2)',
                                        transition: 'all 1.8s cubic-bezier(0.19, 1, 0.22, 1)',
                                        transform: openFaq === index ? 'translateY(-5px) scale(1.02)' : 'translateY(0) scale(1)',
                                        backgroundImage: openFaq === index
                                            ? 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.05) 100%)'
                                            : 'none',
                                    }}
                                    onMouseEnter={(e) => {
                                        if (openFaq !== index) {
                                            e.currentTarget.style.transform = 'translateY(-2px) scale(1.01)';
                                            e.currentTarget.style.boxShadow = '0 20px 40px rgba(79, 172, 254, 0.15)';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (openFaq !== index) {
                                            e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                            e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.2)';
                                        }
                                    }}
                                >
                                    {/* Animated Border */}
                                    <div
                                        className="position-absolute top-0 start-0 w-100 h-100"
                                        style={{
                                            background: openFaq === index
                                                ? 'linear-gradient(135deg, rgba(79, 172, 254, 0.3) 0%, rgba(0, 242, 254, 0.3) 100%)'
                                                : 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
                                            borderRadius: '25px',
                                            padding: '2px',
                                            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                            maskComposite: 'xor',
                                            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                            WebkitMaskComposite: 'xor',
                                            transition: 'all 1.6s cubic-bezier(0.19, 1, 0.22, 1)',
                                        }}
                                    />

                                    <h2 className="accordion-header position-relative">
                                        <button
                                            className={`accordion-button ${openFaq === index ? '' : 'collapsed'} text-white fw-bold position-relative`}
                                            type="button"
                                            style={{
                                                background: 'transparent',
                                                border: 'none',
                                                boxShadow: 'none',
                                                padding: '24px 30px',
                                                fontSize: '1.2rem',
                                                borderRadius: '25px',
                                                transition: 'all 1.4s cubic-bezier(0.19, 1, 0.22, 1)',
                                                overflow: 'hidden',
                                            }}
                                            onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                        >
                                            {/* Question Icon */}
                                            <div
                                                className="me-3 d-flex align-items-center justify-content-center"
                                                style={{
                                                    width: '45px',
                                                    height: '45px',
                                                    background: openFaq === index
                                                        ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                                                        : 'rgba(255, 255, 255, 0.1)',
                                                    borderRadius: '15px',
                                                    transition: 'all 1.4s cubic-bezier(0.19, 1, 0.22, 1)',
                                                    fontSize: '1.3rem',
                                                    boxShadow: openFaq === index
                                                        ? '0 10px 25px rgba(79, 172, 254, 0.4)'
                                                        : 'none',
                                                    transform: openFaq === index ? 'scale(1.05) rotate(180deg)' : 'scale(1) rotate(0deg)',
                                                }}
                                            >
                                                {openFaq === index ? '❓' : '💭'}
                                            </div>

                                            <span className="flex-grow-1 text-start">
                                                {faq.question}
                                            </span>

                                            {/* Animated Arrow */}
                                            <div
                                                className="ms-3"
                                                style={{
                                                    fontSize: '1.5rem',
                                                    transition: 'all 1.4s cubic-bezier(0.19, 1, 0.22, 1)',
                                                    transform: openFaq === index ? 'rotate(180deg) scale(1.1)' : 'rotate(0deg) scale(1)',
                                                    color: openFaq === index ? '#4facfe' : 'rgba(255, 255, 255, 0.6)',
                                                }}
                                            >
                                                ⌄
                                            </div>
                                        </button>
                                    </h2>

                                    {/* Enhanced Collapse with Ultra-Smooth Animation */}
                                    <div
                                        className={`accordion-collapse`}
                                        style={{
                                            height: openFaq === index ? 'auto' : '0px',
                                            maxHeight: openFaq === index ? '1000px' : '0px',
                                            overflow: 'hidden',
                                            transition: 'all 2.2s cubic-bezier(0.04, 0.62, 0.23, 0.98)',
                                            opacity: openFaq === index ? 1 : 0,
                                            transform: openFaq === index ? 'translateY(0) scaleY(1)' : 'translateY(-10px) scaleY(0.95)',
                                            transformOrigin: 'top',
                                        }}
                                    >
                                        <div
                                            className="accordion-body position-relative"
                                            style={{
                                                padding: openFaq === index ? '0 30px 30px 30px' : '0 30px 0 30px',
                                                color: 'rgba(255, 255, 255, 0.85)',
                                                fontSize: '1.1rem',
                                                lineHeight: '1.7',
                                                borderTop: openFaq === index ? '1px solid rgba(79, 172, 254, 0.2)' : '1px solid transparent',
                                                marginTop: '10px',
                                                paddingTop: openFaq === index ? '20px' : '0px',
                                                transition: 'all 1.6s cubic-bezier(0.19, 1, 0.22, 1) 0.4s',
                                                transform: openFaq === index ? 'translateX(0) translateY(0)' : 'translateX(-10px) translateY(-5px)',
                                            }}
                                        >
                                            {/* Ultra-Smooth Answer Icon */}
                                            <div
                                                className="d-inline-flex align-items-center justify-content-center me-3 mb-2"
                                                style={{
                                                    width: '35px',
                                                    height: '35px',
                                                    background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.2) 0%, rgba(79, 172, 254, 0.2) 100%)',
                                                    borderRadius: '12px',
                                                    fontSize: '1.1rem',
                                                    transition: 'all 1.4s cubic-bezier(0.19, 1, 0.22, 1) 0.8s',
                                                    transform: openFaq === index ? 'scale(1) rotate(0deg) translateY(0)' : 'scale(0.7) rotate(-45deg) translateY(-10px)',
                                                    opacity: openFaq === index ? 1 : 0,
                                                }}
                                            >
                                                💡
                                            </div>
                                            <span
                                                style={{
                                                    display: 'inline-block',
                                                    transition: 'all 1.6s cubic-bezier(0.19, 1, 0.22, 1) 0.6s',
                                                    opacity: openFaq === index ? 1 : 0,
                                                    transform: openFaq === index ? 'translateY(0) scale(1)' : 'translateY(15px) scale(0.98)',
                                                }}
                                            >
                                                {faq.answer}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Call to Action */}
                        <div className="text-center mt-5">
                            <div
                                className="card border-0 d-inline-block"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)',
                                    backdropFilter: 'blur(20px)',
                                    borderRadius: '25px',
                                    padding: '30px 40px',
                                    border: '2px solid rgba(79, 172, 254, 0.2)',
                                }}
                            >
                                <h5 className="text-white mb-3 fw-bold">Still have questions?</h5>
                                <p className="text-light opacity-75 mb-4">Our support team is here to help you 24/7</p>
                                <a
                                href='mailto:flashusdtexchange490@gmail.com'
                                    className="btn btn-lg px-5 py-3"
                                    style={{
                                        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                        border: 'none',
                                        borderRadius: '20px',
                                        fontWeight: '600',
                                        color: 'white',
                                        transition: 'all 0.4s ease',
                                        boxShadow: '0 15px 35px rgba(79, 172, 254, 0.3)',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.transform = 'translateY(-3px) scale(1.05)';
                                        e.target.style.boxShadow = '0 20px 40px rgba(79, 172, 254, 0.4)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.transform = 'translateY(0) scale(1)';
                                        e.target.style.boxShadow = '0 15px 35px rgba(79, 172, 254, 0.3)';
                                    }}
                                >
                                    Contact Support 💬
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced CSS Animations */}
            <style jsx>{`
                @keyframes faqFloat {
                    0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
                    50% { transform: translateY(-30px) rotate(180deg); opacity: 1; }
                }
                
                @keyframes faqSpin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                
                @keyframes faqGradientShift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                
                @keyframes faqUnderlinePulse {
                    0%, 100% { opacity: 1; transform: translateX(-50%) scaleX(1); }
                    50% { opacity: 0.7; transform: translateX(-50%) scaleX(1.2); }
                }
                
                @keyframes faqBadgePulse {
                    0%, 100% { transform: scale(1); box-shadow: 0 15px 35px rgba(79, 172, 254, 0.15); }
                    50% { transform: scale(1.05); box-shadow: 0 20px 40px rgba(79, 172, 254, 0.25); }
                }

                .accordion-button:not(.collapsed)::after {
                    display: none;
                }
                
                .accordion-button::after {
                    display: none;
                }
                
                .accordion-button:focus {
                    box-shadow: none !important;
                    border-color: transparent !important;
                }
            `}</style>
        </section>
    );

    const Footer = () => (
        <footer
            className="py-5"
            style={{
                background: 'linear-gradient(135deg, #0C0C0C 0%, #1A1A1A 100%)',
                borderTop: '1px solid rgba(248, 185, 52, 0.1)',
                position: 'relative',
            }}
        >
            {/* Background pattern */}
            <div
                className="position-absolute w-100 h-100"
                style={{
                    backgroundImage: `
                        radial-gradient(circle at 25% 25%, rgba(248, 185, 52, 0.02) 0%, transparent 50%),
                        radial-gradient(circle at 75% 75%, rgba(14, 203, 129, 0.02) 0%, transparent 50%)
                    `,
                    zIndex: 1,
                }}
            ></div>

            <div className="container position-relative" style={{ zIndex: 2 }}>
                <div className="row g-4 mb-5 justify-content-center">
                    <div className="col-lg-4 col-md-6">
                        <div className="mb-4">
                            <h4
                                className="fw-bold mb-3 d-flex align-items-center"
                                style={{
                                    background: 'linear-gradient(135deg, #F8B952 0%, #FCD434 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    fontSize: '1.5rem',
                                }}
                            >
                                <Globe size={28} className="me-2" style={{ color: '#F8B952' }} />
                                FLASH
                            </h4>
                            <p className="mb-4" style={{ color: '#B7BDC6', lineHeight: '1.6' }}>
                                The world's leading cryptocurrency exchange platform. Trade, invest, and earn with complete confidence.
                            </p>

                            {/* Social links */}
                            <div className="d-flex gap-3">
                                {['Twitter', 'Telegram', 'Discord', 'YouTube'].map((social, index) => (
                                    <a
                                        key={index}
                                        href="#"
                                        className="d-flex align-items-center justify-content-center"
                                        style={{
                                            width: '40px',
                                            height: '40px',
                                            background: 'rgba(255, 255, 255, 0.05)',
                                            borderRadius: '10px',
                                            color: '#B7BDC6',
                                            textDecoration: 'none',
                                            transition: 'all 0.3s ease',
                                            border: '1px solid rgba(255, 255, 255, 0.1)',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.background = 'rgba(248, 185, 52, 0.1)';
                                            e.target.style.color = '#F8B952';
                                            e.target.style.borderColor = 'rgba(248, 185, 52, 0.3)';
                                            e.target.style.transform = 'translateY(-2px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                                            e.target.style.color = '#B7BDC6';
                                            e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                            e.target.style.transform = 'translateY(0)';
                                        }}
                                    >
                                        {social.charAt(0)}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                   

                    <div className="col-lg-2 col-md-6">
                        <h6 className="text-white fw-semibold mb-4">Support</h6>
                        <ul className="list-unstyled">
                            {['Contact Support'].map((item, index) => (
                                <li key={index} className="mb-3">
                                    <a
                                         href="https://wa.me/923249496875"
                                        className="text-decoration-none"
                                        style={{
                                            color: '#B7BDC6',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#F8B952'}
                                        onMouseLeave={(e) => e.target.style.color = '#B7BDC6'}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-lg-2 col-md-6">
                        <h6 className="text-white fw-semibold mb-4">Legal</h6>
                        <ul className="list-unstyled">
                            
                                <li className="mb-3">
                                    <Link
                                        to="/privacy-policy"
                                        className="text-decoration-none"
                                        style={{
                                            color: '#B7BDC6',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#F8B952'}
                                        onMouseLeave={(e) => e.target.style.color = '#B7BDC6'}
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                 <li className="mb-3">
                                    <Link
                                        to="/terms-of-service"
                                        className="text-decoration-none"
                                        style={{
                                            color: '#B7BDC6',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#F8B952'}
                                        onMouseLeave={(e) => e.target.style.color = '#B7BDC6'}
                                    >
                                        Terms of Service
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        to="/risk-disclosure"
                                        className="text-decoration-none"
                                        style={{
                                            color: '#B7BDC6',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#F8B952'}
                                        onMouseLeave={(e) => e.target.style.color = '#B7BDC6'}
                                    >
                                        Risk Disclosure
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        to="/cookie-policy"
                                        className="text-decoration-none"
                                        style={{
                                            color: '#B7BDC6',
                                            fontSize: '14px',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#F8B952'}
                                        onMouseLeave={(e) => e.target.style.color = '#B7BDC6'}
                                    >
                                        Cookie Policy
                                    </Link>
                                </li>
                                
                           
                        </ul>
                    </div>
                </div>

                {/* Stats and achievements */}
                <div className="row mb-5">
                    <div className="col-12">
                        <div
                            className="card border-0 p-4"
                            style={{
                                background: 'rgba(248, 185, 52, 0.03)',
                                borderRadius: '16px',
                                border: '1px solid rgba(248, 185, 52, 0.1)',
                            }}
                        >
                            <div className="row text-center">
                                <div className="col-md-3 col-6 mb-3 mb-md-0">
                                    <div className="stat-item">
                                        <h4 className="fw-bold mb-1" style={{ color: '#F8B952' }}>$2.5T+</h4>
                                        <small style={{ color: '#848E9C' }}>Total Trading Volume</small>
                                    </div>
                                </div>
                                <div className="col-md-3 col-6 mb-3 mb-md-0">
                                    <div className="stat-item">
                                        <h4 className="fw-bold mb-1" style={{ color: '#0ECB81' }}>150M+</h4>
                                        <small style={{ color: '#848E9C' }}>Registered Users</small>
                                    </div>
                                </div>
                                <div className="col-md-3 col-6">
                                    <div className="stat-item">
                                        <h4 className="fw-bold mb-1" style={{ color: '#F7931A' }}>350+</h4>
                                        <small style={{ color: '#848E9C' }}>Cryptocurrencies</small>
                                    </div>
                                </div>
                                <div className="col-md-3 col-6">
                                    <div className="stat-item">
                                        <h4 className="fw-bold mb-1" style={{ color: '#4FACFE' }}>100+</h4>
                                        <small style={{ color: '#848E9C' }}>Countries Served</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom section */}
                <div className="border-top pt-4" style={{ borderColor: 'rgba(255, 255, 255, 0.05) !important' }}>
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <p className="mb-0" style={{ color: '#848E9C', fontSize: '14px' }}>
                                &copy; {new Date().getFullYear()} FLASH. All rights reserved.
                            </p>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <div className="d-flex justify-content-md-end justify-content-start align-items-center gap-3">
                                <span style={{ color: '#848E9C', fontSize: '14px' }}>Secured by</span>
                                <div className="d-flex align-items-center gap-2">
                                    <Shield size={16} style={{ color: '#0ECB81' }} />
                                    <span style={{ color: '#0ECB81', fontSize: '12px', fontWeight: '600' }}>
                                        256-bit SSL
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );

    return (
        <>
            <Header />
            <HeroSection />
            <PackagesSection />
            <HowItWorksSection />
            <ContactForm />
            <TestimonialsSection />
            <FAQSection />
            <Footer />

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/923249496875"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-float"
                style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '30px',
                    width: '60px',
                    height: '60px',
                    backgroundColor: '#25D366',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: '50%',
                    boxShadow: '0 8px 25px rgba(37, 211, 102, 0.4)',
                    cursor: 'pointer',
                    zIndex: 9998,
                    transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1) translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(37, 211, 102, 0.6)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1) translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(37, 211, 102, 0.4)';
                }}
            >
                <div className="ripple-background" style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    animation: 'ripple 1.5s infinite',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                }}></div>
                <MessageCircle size={30} color="#FFFFFF" fill="#25D366" />
                <span className="whatsapp-tooltip" style={{
                    position: 'absolute',
                    right: '80px',
                    padding: '8px 15px',
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    color: '#fff',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500',
                    whiteSpace: 'nowrap',
                    opacity: '0',
                    transition: 'all 0.3s ease',
                    transform: 'translateX(10px)',
                    pointerEvents: 'none',
                }}>
                    Chat with us
                </span>
            </a>
        </>
    );
};

export default CryptoLandingPage;