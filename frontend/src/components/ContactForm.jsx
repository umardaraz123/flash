import React, { useState } from 'react';
import { dealService } from '../services/api';
import { CheckCircle, AlertCircle, Upload } from 'lucide-react';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phoneNumber: '',
        walletAddress: '',
        message: ''
    });
    const [paymentScreenshot, setPaymentScreenshot] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPaymentScreenshot(file);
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
            if (!paymentScreenshot) {
                throw new Error('Payment screenshot is required');
            }

            // Convert file to base64
            const base64Screenshot = await convertToBase64(paymentScreenshot);

            const dealData = {
                ...formData,
                paymentScreenshot: base64Screenshot
            };

            await dealService.createDeal(dealData);
            
            setSuccess(true);
            setFormData({
                fullName: '',
                email: '',
                phoneNumber: '',
                walletAddress: '',
                message: ''
            });
            setPaymentScreenshot(null);

            // Reset form
            document.getElementById('paymentScreenshot').value = '';

        } catch (error) {
            setError(error.response?.data?.message || error.message || 'Failed to submit deal');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <section
                id="contact"
                className="py-5"
                style={{
                    background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 100%)',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <div className="container" style={{ 
                    maxWidth: '1430px',
                    position: 'relative',
                    zIndex: 1,
                }}>
                    <div className="row justify-content-center">
                        <div className="col-lg-8 col-md-10">
                            <div
                                className="card border-0 text-center"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    backdropFilter: 'blur(15px)',
                                    borderRadius: '20px',
                                    position: 'relative',
                                    transform: 'translateZ(0)',
                                }}
                            >
                                <div className="card-body p-5">
                                    <div className="mb-4">
                                        <CheckCircle size={64} style={{ color: '#28A745' }} className="mb-3" />
                                        <h2 className="text-white fw-bold mb-3">Deal Submitted Successfully!</h2>
                                        <p className="text-light opacity-75 mb-4">
                                            Thank you for your interest in our face-to-face deals. Our team will review your request and contact you within 24 hours.
                                        </p>
                                        <button
                                            className="btn btn-primary btn-lg px-5 py-3"
                                            onClick={() => setSuccess(false)}
                                            style={{
                                                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                                border: 'none',
                                                borderRadius: '15px',
                                                fontWeight: '600',
                                            }}
                                        >
                                            Submit Another Deal
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section
            id="contact"
            className="py-5"
            style={{
                background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 100%)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <div className="container" style={{ 
                maxWidth: '1430px',
                position: 'relative',
                zIndex: 1,
            }}>
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-md-10">
                        <div
                            className="card border-0"
                            style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                backdropFilter: 'blur(15px)',
                                borderRadius: '20px',
                                position: 'relative',
                                transform: 'translateZ(0)',
                            }}
                        >
                            <div className="card-body p-5">
                                <div className="text-center mb-4">
                                    <h2 className="display-5 fw-bold text-white mb-3">
                                        Face TO {' '}
                                        <span
                                            style={{
                                                background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                            }}
                                        >
                                            FACE DEAL
                                        </span>
                                    </h2>
                                    <p className="text-light opacity-75">
                                        We provide face-to-face deals for high-value investors who prefer in-person transactions. Schedule a secure meet-up with our team.
                                        <br />
                                        <strong>Condition:</strong> To apply for face-to-face deals, minimum purchase of $200 ➝ 20,000 FLASH is required.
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
                                
                                <form className="row g-3" onSubmit={handleSubmit}>
                                    <div className="col-md-6">
                                        <label className="form-label text-white">Full Name</label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            className="form-control"
                                            placeholder="Enter your name"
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
                                            }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-white">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            placeholder="Enter your email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            style={{
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                border: '2px solid rgba(248, 185, 52, 0.2)',
                                                borderRadius: '12px',
                                                color: '#fff',
                                                padding: '16px 20px',
                                                fontSize: '15px',
                                            }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-white">Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phoneNumber"
                                            className="form-control"
                                            placeholder="Enter your phone number"
                                            value={formData.phoneNumber}
                                            onChange={handleInputChange}
                                            required
                                            style={{
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                border: '2px solid rgba(248, 185, 52, 0.2)',
                                                borderRadius: '12px',
                                                color: '#fff',
                                                padding: '16px 20px',
                                                fontSize: '15px',
                                            }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-white">Wallet Address</label>
                                        <input
                                            type="text"
                                            name="walletAddress"
                                            className="form-control"
                                            placeholder="Enter your wallet address"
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
                                                transition: 'all 0.3s ease',
                                                position: 'relative',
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
                                                <div className="mb-3">
                                                    <Upload
                                                        size={48}
                                                        style={{
                                                            color: paymentScreenshot ? '#0ECB81' : '#F8B952',
                                                            marginBottom: '1rem',
                                                        }}
                                                    />
                                                </div>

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
                                            name="message"
                                            className="form-control"
                                            rows="4"
                                            placeholder="Your message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            style={{
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                border: '2px solid rgba(248, 185, 52, 0.2)',
                                                borderRadius: '12px',
                                                color: '#fff',
                                                padding: '16px 20px',
                                                fontSize: '15px',
                                                resize: 'vertical',
                                            }}
                                        />
                                    </div>
                                    <div className="col-12 text-center">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="btn btn-primary btn-lg px-5 py-3"
                                            style={{
                                                background: loading 
                                                    ? 'rgba(255, 255, 255, 0.1)'
                                                    : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                                border: 'none',
                                                borderRadius: '15px',
                                                fontWeight: '600',
                                                cursor: loading ? 'not-allowed' : 'pointer',
                                            }}
                                        >
                                            {loading ? (
                                                <div className="d-flex align-items-center">
                                                    <div
                                                        className="spinner-border spinner-border-sm me-2"
                                                        style={{ width: '16px', height: '16px' }}
                                                    ></div>
                                                    Submitting...
                                                </div>
                                            ) : (
                                                'Submit Deal Request'
                                            )}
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

export default ContactForm;
