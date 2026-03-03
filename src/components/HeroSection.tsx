import React from 'react';

export default function HeroSection() {
    return (
        <section className="hero" style={{ position: 'relative', zIndex: '2' }}>
            <div className="hero-left">
                <div className="hero-eyebrow">ActionBoard · Voltron Castle · Desktop AI Lab</div>
                <h1 className="hero-h1">
                    <span className="line1">Build Your First</span>
                    <span className="line2">AI Operations Lab</span>
                    <span className="line3">In Your Desktop</span>
                </h1>
                <p className="hero-body">
                    Voltron Castle is a <strong>supercharged Desktop AI Agent Application</strong> — completely private with bank-grade security. A unified interface to build your own AI lab, acquire skills at the speed of AI innovation, and <strong>build anything you can imagine</strong> — with your children, your team, your world. <strong>Voltron Lion Agents are there to help you every step of the way.</strong>
                </p>
                <div className="hero-btns">
                    <a href="#download" className="btn-gold">Download Free</a>
                    <a href="#lions" className="btn-ghost">Meet Your Lions ↓</a>
                </div>
            </div>
            <div className="hero-right">
                <div className="hero-glow"></div>
                <div className="hero-logo-wrap">
                    <img src="/img-2.webp" alt="Voltron Castle" />
                </div>
            </div>
        </section>
    );
}
