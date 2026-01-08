import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer style={{ backgroundColor: '#111827', color: '#F9FAFB', padding: '4rem 0' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem', marginBottom: '3rem' }}>

                    {/* Brand */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.5rem', marginBottom: '1rem' }}>
                            <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)', borderRadius: '8px' }}></div>
                            SellSharp
                        </div>
                        <p style={{ color: '#9CA3AF', lineHeight: 1.6, maxWidth: '300px' }}>
                            SellSharp empowers sales teams to craft personalized, AI-driven emails that convert.
                        </p>
                    </div>

                    {/* Links */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                        <div>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Product</h4>
                            <ul style={{ listStyle: 'none', color: '#D1D5DB', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}>Features</a></li>
                                <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}>Pricing</a></li>
                                <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}>Integrations</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Company</h4>
                            <ul style={{ listStyle: 'none', color: '#D1D5DB', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}>About</a></li>
                                <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}>Blog</a></li>
                                <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}>Careers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Legal</h4>
                            <ul style={{ listStyle: 'none', color: '#D1D5DB', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}>Privacy</a></li>
                                <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}>Terms</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid #374151', paddingTop: '2rem', textAlign: 'center', color: '#6B7280', fontSize: '0.875rem' }}>
                    © {new Date().getFullYear()} SellSharp. All rights reserved. Built for demo purposes.
                </div>
            </div>
        </footer>
    );
};
