import React, { useState, useEffect, useCallback } from 'react';
import { ChevronDown, Star, Check, Upload, ArrowRight, Shield, Zap, Users, Globe, ChevronLeft, ChevronRight, CreditCard, Wallet, Clock,MessageCircle } from 'lucide-react';
import heroImage from '../assets/Hero-sec-img.png';

const CryptoLandingPage = ({ setCurrentPage, setSelectedPackage }) => {
    // Simple individual states - this prevents input lag
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [walletAddress, setWalletAddress] = useState('');
    const [paymentScreenshot, setPaymentScreenshot] = useState(null);
    const [message, setMessage] = useState('');

    // Simple form submission
    const handleContactSubmit = (e) => {
        e.preventDefault();
        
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
        setFullName('');
        setEmail('');
        setPhone('');
        setWalletAddress('');
        setPaymentScreenshot(null);
        setMessage('');
        
        const fileInput = document.getElementById('paymentScreenshot');
        if (fileInput) fileInput.value = '';
    };

    // Simple file handler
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

    const ContactForm = () => {
        return (
            <section id="contact" className="py-5" style={{
                background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 100%)',
            }}>
                <div className="container" style={{ maxWidth: '1430px' }}>
                    <div className="row justify-content-center">
                        <div className="col-lg-8 col-md-10">
                            <div className="card border-0" style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                backdropFilter: 'blur(15px)',
                                borderRadius: '20px',
                            }}>
                                <div className="card-body p-5">
                                    <div className="text-center mb-4">
                                        <h2 className="display-5 fw-bold text-white mb-3">
                                            Face TO {' '}
                                            <span style={{
                                                background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                            }}>
                                                FACE DEAL
                                            </span>
                                        </h2>
                                        <p className="text-light opacity-75">
                                            We provide face-to-face deals for high-value investors who prefer in-person transactions. Schedule a secure meet-up with our team.
                                            <br />
                                            <strong>Condition:</strong> To apply for face-to-face deals, minimum purchase of $2,000 ➝ 200,000 FLASH is required.
                                        </p>
                                    </div>
                                    
                                    <form className="row g-3" onSubmit={handleContactSubmit}>
                                        <div className="col-md-6">
                                            <label className="form-label text-white">Full Name</label>
                                            <input
                                                type="text"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                className="form-control"
                                                placeholder="Enter your name"
                                                required
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.1)',
                                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                                    borderRadius: '10px',
                                                    color: 'white',
                                                    padding: '12px 16px',
                                                }}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label text-white">Email Address</label>
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="form-control"
                                                placeholder="Enter your email"
                                                required
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.1)',
                                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                                    borderRadius: '10px',
                                                    color: 'white',
                                                    padding: '12px 16px',
                                                }}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label text-white">Phone Number</label>
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                className="form-control"
                                                placeholder="Enter your phone number"
                                                required
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.1)',
                                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                                    borderRadius: '10px',
                                                    color: 'white',
                                                    padding: '12px 16px',
                                                }}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label text-white">Wallet Address</label>
                                            <input
                                                type="text"
                                                value={walletAddress}
                                                onChange={(e) => setWalletAddress(e.target.value)}
                                                className="form-control"
                                                placeholder="Enter your wallet address"
                                                required
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.1)',
                                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                                    borderRadius: '10px',
                                                    color: 'white',
                                                    padding: '12px 16px',
                                                }}
                                            />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label text-white fw-semibold mb-2">
                                                Payment Screenshot <span style={{ color: '#ff4757' }}>*</span>
                                            </label>
                                            <div
                                                className="mb-4"
                                                style={{
                                                    border: `2px dashed ${paymentScreenshot ? '#0ECB81' : 'rgba(248, 185, 52, 0.3)'}`,
                                                    borderRadius: '16px',
                                                    padding: '2rem',
                                                    background: paymentScreenshot 
                                                        ? 'rgba(14, 203, 129, 0.05)' 
                                                        : 'rgba(248, 185, 52, 0.03)',
                                                    textAlign: 'center',
                                                    cursor: 'pointer',
                                                }}
                                                onClick={() => document.getElementById('paymentScreenshot').click()}
                                            >
                                                <input
                                                    type="file"
                                                    id="paymentScreenshot"
                                                    className="d-none"
                                                    accept="image/*"
                                                    onChange={handleFileChange}
                                                    required
                                                />

                                                <div>
                                                    <Upload
                                                        size={48}
                                                        style={{
                                                            color: paymentScreenshot ? '#0ECB81' : '#F8B952',
                                                            marginBottom: '1rem',
                                                        }}
                                                    />

                                                    {paymentScreenshot ? (
                                                        <div>
                                                            <h5 className="text-white fw-semibold mb-2">Payment Screenshot Uploaded!</h5>
                                                            <p className="mb-2" style={{ color: '#0ECB81', fontWeight: '600' }}>
                                                                📄 {paymentScreenshot.name}
                                                            </p>
                                                            <p className="mb-2" style={{ color: '#B7BDC6', fontSize: '14px' }}>
                                                                Size: {(paymentScreenshot.size / 1024 / 1024).toFixed(2)} MB
                                                            </p>
                                                            <button
                                                                type="button"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setPaymentScreenshot(null);
                                                                    document.getElementById('paymentScreenshot').value = '';
                                                                }}
                                                                style={{
                                                                    background: 'rgba(248, 67, 85, 0.1)',
                                                                    border: '1px solid #F84355',
                                                                    color: '#F84355',
                                                                    padding: '8px 16px',
                                                                    borderRadius: '8px',
                                                                    fontSize: '14px',
                                                                    cursor: 'pointer',
                                                                    marginTop: '8px',
                                                                }}
                                                            >
                                                                Clear & Choose Different File
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <div>
                                                            <h5 className="text-white fw-semibold mb-2">Upload Payment Screenshot</h5>
                                                            <p className="mb-3" style={{ color: '#B7BDC6' }}>
                                                                Drag and drop your payment confirmation or <span style={{ color: '#F8B952' }}>click to browse</span>
                                                            </p>
                                                            <small style={{ color: '#848E9C' }}>
                                                                Supported formats: JPG, PNG, JPEG (Max 10MB)
                                                            </small>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label text-white">Message</label>
                                            <textarea
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                className="form-control"
                                                rows="4"
                                                placeholder="Your message"
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.1)',
                                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                                    borderRadius: '10px',
                                                    color: 'white',
                                                    padding: '12px 16px',
                                                    resize: 'vertical',
                                                }}
                                            />
                                        </div>
                                        <div className="col-12 text-center">
                                            <button
                                                type="submit"
                                                className="btn btn-primary btn-lg px-5 py-3"
                                                style={{
                                                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                                    border: 'none',
                                                    borderRadius: '15px',
                                                    fontWeight: '600',
                                                }}
                                            >
                                                Send Message
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    };

    // Return just the ContactForm for testing
    return (
        <div>
            <ContactForm />
        </div>
    );
};

export default CryptoLandingPage;
