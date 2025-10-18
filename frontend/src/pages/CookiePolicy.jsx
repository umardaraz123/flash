import React from 'react';

const CookiePolicy = () => (
  <section
    className="py-5 d-flex align-items-center justify-content-center min-vh-100"
    style={{
      background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 100%)',
      color: '#B7BDC6',
      minHeight: '100vh',
    }}
  >
    <div className="container" style={{ maxWidth: 900 }}>
      <div
        className="card border-0 shadow-lg cookie-policy"
        style={{
          background: 'rgba(255,255,255,0.04)',
          borderRadius: '24px',
          border: '1px solid rgba(255,255,255,0.08)',
          padding: '2.5rem',
          color: '#fff',
        }}
      >
        <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}>
          <a
            href="/"
            className="d-inline-flex align-items-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #F8B952 0%, #FFD366 100%)',
              color: '#222',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '1.08rem',
              boxShadow: '0 4px 16px rgba(248, 185, 52, 0.10)',
              padding: '10px 22px 10px 18px',
              textDecoration: 'none',
              letterSpacing: '0.5px',
              border: 'none',
              transition: 'all 0.18s',
              position: 'relative',
            }}
            onMouseEnter={e => {
              e.target.style.background = 'linear-gradient(135deg, #FFD366 0%, #F8B952 100%)';
              e.target.style.color = '#111';
              e.target.style.boxShadow = '0 8px 24px rgba(248, 185, 52, 0.18)';
            }}
            onMouseLeave={e => {
              e.target.style.background = 'linear-gradient(135deg, #F8B952 0%, #FFD366 100%)';
              e.target.style.color = '#222';
              e.target.style.boxShadow = '0 4px 16px rgba(248, 185, 52, 0.10)';
            }}
          >
            <span style={{ fontSize: '1.3em', display: 'flex', alignItems: 'center', marginRight: '2px' }}>
              {/* SVG Arrow Left */}
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="11" cy="11" r="11" fill="#fff" fillOpacity="0.13"/>
                <path d="M13.5 7L9.5 11L13.5 15" stroke="#F8B952" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span style={{ fontWeight: 700, letterSpacing: '0.5px' }}>Back to Home</span>
          </a>
        </div>
        <h1 className="fw-bold mb-4" style={{ color: '#fff', fontSize: '2.2rem' }}>Cookie Policy</h1>
        <p className="mb-4" style={{ fontSize: '1.1rem', color: '#fff' }}>
          This website uses cookies to improve user experience and performance.
        </p>
        <h5 className="fw-semibold mt-4 mb-2" style={{ color: '#fff' }}>1. What Are Cookies?</h5>
        <p style={{ fontSize: '1rem', marginBottom: 24, color: '#fff' }}>
          Cookies are small text files stored on your device to remember your preferences and activity.
        </p>
        <h5 className="fw-semibold mt-4 mb-2" style={{ color: '#fff' }}>2. Types of Cookies We Use</h5>
        <ul style={{ color: '#fff', fontSize: '1rem', marginBottom: 24, paddingLeft: 24 }}>
          <li><b>Essential:</b> Required for website operation</li>
          <li><b>Analytics:</b> Help us understand user behavior</li>
          <li><b>Preferences:</b> Save your settings and preferences</li>
        </ul>
        <h5 className="fw-semibold mt-4 mb-2" style={{ color: '#fff' }}>3. Managing Cookies</h5>
        <p style={{ fontSize: '1rem', marginBottom: 0, color: '#fff' }}>
          You can manage cookies through your browser settings. By using our site, you consent to our use of cookies.
        </p>
      </div>
    </div>
  </section>
);

export default CookiePolicy;
