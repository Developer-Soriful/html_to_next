export default function CollabSection() {
    return (
        <>
            <div className="divider"></div>

            {/* ══ COLLAB ══ */}
            <div id="collab" className="sec-head reveal">
                <span className="overline">Global Network</span>
                <h2 className="sec-title">Connect to the <span className="a">World&apos;s</span> Formation</h2>
            </div>

            <div className="collab-wrap reveal">
                <div className="collab-box">
                    <h2 className="cbig">Your Castle.<br /><span style={{ color: "var(--gold)" }}>The World&apos;s</span> Research.</h2>
                    <p className="csub">Voltron integrates with <strong>ActionBoard Cloud AI Pods</strong> — a global network of 1,200+ research stations. Collaborate across 47 countries, earn academic validation from university partners, and scale your AI lab findings to institutions that matter.</p>
                    <div className="stats-row">
                        <div className="stat"><span className="stat-n">47</span><span className="stat-l">Countries</span></div>
                        <div className="stat"><span className="stat-n">1,200+</span><span className="stat-l">AI Research Pods</span></div>
                        <div className="stat"><span className="stat-n">12</span><span className="stat-l">University Partners</span></div>
                        <div className="stat"><span className="stat-n">10K+</span><span className="stat-l">Organic Signups</span></div>
                        <div className="stat"><span className="stat-n">$1.9M</span><span className="stat-l">ARR</span></div>
                    </div>
                    <div className="partners">
                        <span className="ptag">American University Bangladesh</span>
                        <span className="ptag">UN WFP Program</span>
                        <span className="ptag">ActionBoard Cloud</span>
                        <span className="ptag">AWS Partner Network</span>
                        <span className="ptag">Anthropic · Claude Code</span>
                        <span className="ptag">NVIDIA DGX</span>
                    </div>
                </div>
            </div>
        </>
    );
}
