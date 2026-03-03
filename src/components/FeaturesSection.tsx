export default function FeaturesSection() {
    return (
        <>
            <div className="divider"></div>

            {/* ══ PLATFORM FEATURES ══ */}
            <div id="features" className="sec-head reveal">
                <span className="overline">Platform Architecture</span>
                <h2 className="sec-title">What Makes the <span className="a">Castle</span> Unbreakable</h2>
            </div>

            <div className="bento-wrap reveal">
                <div className="bento">
                    <div className="bc s8">
                        <span className="btag tg">Action Graph</span>
                        <h3 className="bt">Your Unique AI Memory — Built by Claude Code</h3>
                        <p className="bb">Every action writes an <strong>ActionNode</strong> to your personal Action Graph. Append-only, audit-ready, and fully local. Lions query it before every action — Mission 1: 100% supervised. By Mission 10: <strong>85%+ autonomous</strong>. Your graph is yours alone. No two castles are alike.</p>
                        <div className="code-blk">
                            <span className="cm"># Before every Lion action — no exceptions</span><br />
                            <span className="cg">graph</span><span className="cm">.</span><span className="cgo">query</span><span className="cm">({`{`} intent: </span><span className="cg">&quot;validate architecture&quot;</span><span className="cm">,</span><br />
                            <span className="cm">&nbsp;&nbsp;pattern_tags: [</span><span className="cg">&quot;aws&quot;, &quot;compliance&quot;</span><span className="cm">],</span><br />
                            <span className="cm">&nbsp;&nbsp;min_reuse_score: </span><span className="cgo">0.70</span><span className="cm"> {`}`}</span><br />
                            <span className="cm">→ match: ag_047 · score: </span><span className="cgo">0.94</span><span className="cm"> · auto-authorized ✓</span>
                        </div>
                        <div className="bg-glyph">GRAPH</div>
                    </div>
                    <div className="bc s4">
                        <span className="btag tp">Ticker Service</span>
                        <h3 className="bt">Lions Never Sleep</h3>
                        <p className="bb"><strong>Green Lion wakes every 5 min.</strong> Yellow wakes every 10. Blue pulses every 15. Black reviews signals every hour. While you rest, the Formation watches everything — your KB, your infra, your integrations — and acts.</p>
                        <div className="bg-glyph">⏰</div>
                    </div>
                    <div className="bc s4">
                        <span className="btag tr">NanoClaw Pods</span>
                        <h3 className="bt">25 Precision Execution Units</h3>
                        <p className="bb">Each Lion runs <strong>5 Python pods</strong> — sandboxed, memory-capped, network-scoped. researcher · analyst · coder · guardian · connector — and 20 more. Zero standing permissions. Every pod exits clean.</p>
                        <div className="bg-glyph">⚙</div>
                    </div>
                    <div className="bc s8">
                        <span className="btag tgn">Bank-Grade Privacy</span>
                        <h3 className="bt">Completely Private. Completely Yours.</h3>
                        <p className="bb">Your Action Graph, credentials, and KB collections live <strong>on your hardware only</strong>. Yellow Lion encrypts every secret at rest. L-1 Encryption Active is visible in every session. <strong>No telemetry. No cloud sync. No exceptions.</strong> Your children&apos;s projects and your enterprise data share the same vault — and neither leaves your walls.</p>
                        <div className="bg-glyph">🔒</div>
                    </div>
                    <div className="bc s6">
                        <span className="btag tb">Human-in-the-Loop</span>
                        <h3 className="bt">You Are Always the Paladin</h3>
                        <p className="bb">Novel actions without a prior graph reference <strong>always halt and ask you</strong>. Clear options: Approve, Modify, Reject, Defer. Every decision becomes a new graph reference. <strong>Your approvals make the castle smarter.</strong></p>
                        <div className="bg-glyph">✓</div>
                    </div>
                    <div className="bc s6">
                        <span className="btag tg">AIOps Maturity</span>
                        <h3 className="bt">7-Level Skill Track</h3>
                        <p className="bb">From <strong>AI Action Apprentice → Chief AutoAction Officer</strong>. Every chat, Formation, NanoClaw task, and CLI command earns XP. Your rank is a <strong>verified credential</strong> backed by real execution history — not a certificate.</p>
                        <div className="bg-glyph">LVL</div>
                    </div>
                    <div className="bc s12">
                        <span className="btag tp">Proof of Thought</span>
                        <h3 className="bt">Every Action Explained Before It Happens</h3>
                        <p className="bb" style={{ maxWidth: "780px" }}>Lions write their full <strong>reasoning chain before acting</strong> — the intent, the Action Graph reference, the blast radius, the rollback plan, the success definition. Not compliance logging. <strong>The castle thinking out loud</strong>, so you always know exactly what&apos;s happening and why. Mission debriefs surface the most important decisions in plain language you can actually understand.</p>
                        <div className="bg-glyph">PROOF</div>
                    </div>
                </div>
            </div>
        </>
    );
}
