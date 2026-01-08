import React from 'react';

const features = [
    {
        title: 'AI Email Generator',
        description: 'Create persuasive emails instantly with trained AI that mimics top sales performers.',
        icon: '✨'
    },
    {
        title: 'Smart Personalization',
        description: 'Auto-inserts for names, roles, industries, and intents help boost relevance and reply rates.',
        icon: '🎯'
    },
    {
        title: 'Tone & Style Control',
        description: 'Choose between friendly, persuasive, or direct tones for each stage of your sales funnel.',
        icon: '🎚️'
    },
    {
        title: '1-Click Campaigns',
        description: 'Launch entire sequences with one click—great for product announcements or follow-ups.',
        icon: '🚀'
    },
    {
        title: 'Performance Analytics',
        description: 'Track opens, clicks, and conversions to continuously improve what works.',
        icon: '📊'
    },
    {
        title: 'Lead Scoring AI',
        description: 'Identify hot prospects with AI that scores leads based on behavior and engagement history.',
        icon: '🔥'
    }
];

export const Features: React.FC = () => {
    return (
        <section id="features" className="section" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: '4rem', maxWidth: '700px', marginInline: 'auto' }}>
                    <h2 className="h2">Supercharge your sales outreach</h2>
                    <p className="text-lg">
                        SellSharp combines proven sales principles with cutting-edge AI to help your team convert faster.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            style={{
                                backgroundColor: 'var(--color-white)',
                                padding: '2rem',
                                borderRadius: '1rem',
                                border: '1px solid var(--color-border)',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                cursor: 'default'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'none';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <div style={{
                                fontSize: '2rem',
                                marginBottom: '1rem',
                                backgroundColor: '#EEF2FF',
                                width: '60px',
                                height: '60px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '0.75rem'
                            }}>
                                {feature.icon}
                            </div>
                            <h3 className="h3">{feature.title}</h3>
                            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
