import React from 'react';

const solutions = [
    { group: 'For SaaS Products', desc: 'Deliver onboarding, updates, and retention flows automatically.' },
    { group: 'For Agencies', desc: 'Automate content workflows for multiple clients without compromising personalization.' },
    { group: 'For Freelancers', desc: 'Land more gigs with polished outreach and consistent follow-ups.' },
    { group: 'For Sales Teams', desc: 'Accelerate outreach with AI-generated, context-aware emails at scale.' },
    { group: 'For E-Commerce', desc: 'Recover carts, upsell, and reactivate customers on autopilot.' },
    { group: 'For Enterprise Ops', desc: 'Ensure compliance, localization, and brand consistency at global scale.' }
];

export const Solutions: React.FC = () => {
    return (
        <section id="solutions" className="section">
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

                <div>
                    <h2 className="h2" style={{ marginBottom: '1.5rem' }}>Solutions Designed to Deliver Results</h2>
                    <p className="text-lg" style={{ marginBottom: '2rem' }}>
                        SellSharp adapts to every business model — see how it fits yours. Whether you're a startup or an enterprise, cur platform scales with you.
                    </p>
                    <a href="#" style={{ color: 'var(--color-primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                        See all use cases →
                    </a>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                    {solutions.map((item, idx) => (
                        <div
                            key={idx}
                            style={{
                                padding: '1.5rem',
                                borderLeft: '4px solid var(--color-border)',
                                backgroundColor: 'var(--color-white)',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderLeftColor = 'var(--color-primary)';
                                e.currentTarget.style.backgroundColor = '#EEF2FF';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderLeftColor = 'var(--color-border)';
                                e.currentTarget.style.backgroundColor = 'var(--color-white)';
                            }}
                        >
                            <h4 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.25rem' }}>{item.group}</h4>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{item.desc}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};
