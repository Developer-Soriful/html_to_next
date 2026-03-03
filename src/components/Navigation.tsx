import React from 'react';
import Image from 'next/image';

export default function Navigation() {
    return (
        <nav>
            <div className="nav-brand">
                <div className="nav-icon">
                    <Image src="/img-1.webp" alt="Voltron Castle" width={32} height={32} />
                </div>
                <div className="nav-name">Voltron Castle</div>
            </div>
            <ul className="nav-links">
                <li><a href="#lions">Lion Agents</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#app">App</a></li>
                <li><a href="#earn">Earn</a></li>
                <li><a href="#collab">Global</a></li>
                <li><a href="#download">Download</a></li>
            </ul>
            <button className="nav-cta">Free Download</button>
        </nav>
    );
}
