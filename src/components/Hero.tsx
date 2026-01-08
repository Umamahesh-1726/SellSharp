import React from 'react';

export const Hero: React.FC = () => {
    return (
        <section className="section" style={{ paddingTop: '4rem', paddingBottom: '6rem', overflow: 'hidden' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

                    {/* Content */}
                    <div style={{ maxWidth: '600px' }}>
                        <div style={{
                            display: 'inline-block',
                            padding: '0.25rem 0.75rem',
                            backgroundColor: '#EEF2FF',
                            color: 'var(--color-primary)',
                            borderRadius: '999px',
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            marginBottom: '1.5rem'
                        }}>
                            New: GPT-4o Integration is live ending soon
                        </div>

                        <h1 className="h1">
                            AI-Powered Emails That <span style={{ color: 'var(--color-primary)' }}>Close Deals</span>
                        </h1>

                        <p className="text-lg" style={{ marginBottom: '2rem', lineHeight: 1.6 }}>
                            SellSharp helps sales teams write smarter, faster, and more personalized emails that turn leads into customers — at scale.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                                Start Free Trial
                            </button>
                            <button className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                                View Demo
                            </button>
                        </div>

                        <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                            No credit card required · 14-day free trial
                        </p>
                    </div>

                    {/* Visual / Image */}
                    <div style={{ position: 'relative' }}>
                        {/* Abstract Background Blotches */}
                        <div style={{ position: 'absolute', top: '-20%', right: '-20%', width: '400px', height: '400px', background: 'var(--color-secondary)', opacity: 0.1, filter: 'blur(80px)', borderRadius: '50%', zIndex: -1 }}></div>
                        <div style={{ position: 'absolute', bottom: '-20%', left: '-20%', width: '400px', height: '400px', background: 'var(--color-primary)', opacity: 0.1, filter: 'blur(80px)', borderRadius: '50%', zIndex: -1 }}></div>

                        {/* Dashboard Mockup */}
                        <div style={{
                            background: 'white',
                            borderRadius: '1rem',
                            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                            border: '1px solid var(--color-border)',
                            padding: '1rem',
                            transform: 'perspective(1000px) rotateY(-5deg)',
                            transition: 'transform 0.3s ease'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) scale(1.02)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'perspective(1000px) rotateY(-5deg)'}
                        >
                            {/* Mock UI Header */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }}></div>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }}></div>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }}></div>
                                <div style={{ marginLeft: '1rem', height: '8px', width: '200px', background: '#F3F4F6', borderRadius: '4px' }}></div>
                            </div>

                            {/* Mock Email Content */}
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#E0E7FF', flexShrink: 0 }}></div>
                                <div style={{ width: '100%' }}>
                                    <div style={{ height: '12px', width: '40%', background: '#111827', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                                    <div style={{ height: '8px', width: '20%', background: '#9CA3AF', borderRadius: '4px', marginBottom: '1.5rem' }}></div>

                                    <div style={{ height: '8px', width: '90%', background: '#F3F4F6', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                                    <div style={{ height: '8px', width: '85%', background: '#F3F4F6', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                                    <div style={{ height: '8px', width: '95%', background: '#F3F4F6', borderRadius: '4px', marginBottom: '0.5rem' }}></div>

                                    <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#F9FAFB', borderRadius: '0.5rem', borderLeft: '4px solid var(--color-primary)' }}>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.25rem' }}>AI Suggestion</div>
                                        <div style={{ fontSize: '0.875rem', color: '#4B5563' }}>Try referencing their recent funding round to increase relevance.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Logos Section */}
            <div className="container" style={{ marginTop: '4rem', opacity: 0.6 }}>
                <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>TRUSTED BY SALES TEAMS AT</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap', filter: 'grayscale(1)' }}>
                    {['Acme Corp', 'GlobalTech', 'Nebula', 'Circle', 'FoxRun'].map(logo => (
                        <div key={logo} style={{ fontWeight: 700, fontSize: '1.25rem', color: '#9CA3AF' }}>{logo}</div>
                    ))}
                </div>
            </div>
        </section>
    );
};
