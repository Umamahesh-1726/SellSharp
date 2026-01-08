import React, { useState, useEffect } from 'react';

export const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 50,
                backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
                backdropFilter: isScrolled ? 'blur(10px)' : 'none',
                borderBottom: isScrolled ? '1px solid var(--color-border)' : '1px solid transparent',
                transition: 'all 0.3s ease'
            }}
        >
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
                {/* Logo */}
                <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.25rem', color: 'var(--color-text-main)' }}>
                    <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)', borderRadius: '8px' }}></div>
                    SellSharp
                </a>

                {/* Desktop Nav */}
                <nav style={{ display: 'flex', gap: '2rem' }} className="desktop-nav">
                    {['Features', 'Solutions', 'Pricing', 'Resources'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            style={{ fontWeight: 500, color: 'var(--color-text-muted)', transition: 'color 0.2s' }}
                            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
                        >
                            {item}
                        </a>
                    ))}
                </nav>

                {/* CTA Buttons */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <a href="#" style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>Log in</a>
                    <button className="btn btn-primary">Start Free Trial</button>
                </div>
            </div>
        </header>
    );
};
