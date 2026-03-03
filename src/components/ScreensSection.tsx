export default function ScreensSection() {
    return (
        <>
            <div className="divider"></div>

            {/* ══ APP SCREENSHOTS ══ */}
            <div id="app" className="sec-head reveal">
                <span className="overline">Platform in Action</span>
                <h2 className="sec-title">The Castle, <span className="a">Live</span></h2>
                <p className="sec-body">Real screenshots from the ActionBoard Voltron desktop app. This is what your AI operating experience actually looks like.</p>
            </div>

            <div className="screens-wrap">

                <div className="screen-spotlight reveal">
                    <div className="ss-frame">
                        <div className="mac-bar"><div className="mdt" style={{ background: "#ff5f57" }}></div><div className="mdt" style={{ background: "#febc2e" }}></div><div className="mdt" style={{ background: "#28c840" }}></div><span style={{ fontFamily: "var(--mono)", fontSize: ".6rem", color: "rgba(255,255,255,.25)", marginLeft: "auto" }}>MASTER BOARD</span></div>
                        <img src="/img-9.webp" alt="Master Board" />
                    </div>
                    <div className="ss-content">
                        <span className="ss-tag tg">Master Board</span>
                        <h3 className="ss-title">Your Castle Command Center</h3>
                        <p className="ss-body">All 5 Lion Agents — Shiro, Pidge, Lance, Keith, Hunk — live status at a glance. <strong>AIOps Maturity Level 3: Castle Operator</strong>. Action Chat Hub on the right for direct tactical commands. Princess Allura guides you through the RAOARA action loop. L-1 Encryption always active.</p>
                        <div className="pills"><span className="pill">AIOps Level 3</span><span className="pill">5 Lions Active</span><span className="pill">Allura Guide</span><span className="pill">L-1 Encrypted</span></div>
                    </div>
                </div>

                <div className="screen-spotlight rev reveal">
                    <div className="ss-frame">
                        <div className="mac-bar"><div className="mdt" style={{ background: "#ff5f57" }}></div><div className="mdt" style={{ background: "#febc2e" }}></div><div className="mdt" style={{ background: "#28c840" }}></div><span style={{ fontFamily: "var(--mono)", fontSize: ".6rem", color: "rgba(255,255,255,.25)", marginLeft: "auto" }}>LIVE FORMATION</span></div>
                        <img src="/img-10.webp" alt="Live Formation" />
                    </div>
                    <div className="ss-content">
                        <span className="ss-tag tr">Live Formation</span>
                        <h3 className="ss-title">Watch Lions Work in Real Time</h3>
                        <p className="ss-body"><strong>Red Lion: KINETIC BREACH — 65%.</strong> Green Lion: PERIMETER SWEEP — Scanning 22%. Blue Lion: SHIELD LOCK — Stable. Every task attributed to its Lion. Every execution step visible. Local AI + Cloud AI toggle for hybrid inference. <strong>You always know what&apos;s happening.</strong></p>
                        <div className="pills"><span className="pill">Real-time Progress</span><span className="pill">Lion Attribution</span><span className="pill">Local + Cloud AI</span><span className="pill">Full Audit Trail</span></div>
                    </div>
                </div>

                <div className="screen-spotlight reveal">
                    <div className="ss-frame">
                        <div className="mac-bar"><div className="mdt" style={{ background: "#ff5f57" }}></div><div className="mdt" style={{ background: "#febc2e" }}></div><div className="mdt" style={{ background: "#28c840" }}></div><span style={{ fontFamily: "var(--mono)", fontSize: ".6rem", color: "rgba(255,255,255,.25)", marginLeft: "auto" }}>PALADIN GOALS</span></div>
                        <img src="/img-11.webp" alt="Paladin Goals" />
                    </div>
                    <div className="ss-content">
                        <span className="ss-tag tp">AIOps Maturity</span>
                        <h3 className="ss-title">Earn XP. Build Real AI Skills.</h3>
                        <p className="ss-body">Every action counts. <strong>82 chat messages × 5 = 410 XP</strong>. 16 Formations × 50 = 800 XP. 3 NanoClaw tasks × 25 = 75 XP. The XP breakdown is your <strong>live proof of work</strong>. 654 XP from Lion Pilot. 7 rank milestones. The castle turns daily AI use into a verified professional credential.</p>
                        <div className="pills"><span className="pill">1,346 / 2,000 XP</span><span className="pill">7 Rank Levels</span><span className="pill">Active Today</span></div>
                    </div>
                </div>

                <div className="screen-3up reveal" style={{ marginTop: "3rem" }}>
                    <div className="s3card">
                        <div className="mac-bar" style={{ borderRadius: "0", marginBottom: "0" }}><div className="mdt" style={{ background: "#ff5f57" }}></div><div className="mdt" style={{ background: "#febc2e" }}></div><div className="mdt" style={{ background: "#28c840" }}></div></div>
                        <img src="/img-12.webp" alt="MCP Servers" />
                        <div className="s3cap"><span className="s3cap-tag" style={{ color: "var(--purple)" }}>MCP Local Servers</span><div className="s3cap-title">58 Tools Online</div><div className="s3cap-body">9/10 servers live. ActionBoard Core, Student Server, Multimedia, Twitter/X, DocStrange, ETL Pipeline. One click to execute any tool.</div></div>
                    </div>
                    <div className="s3card">
                        <div className="mac-bar" style={{ borderRadius: "0", marginBottom: "0" }}><div className="mdt" style={{ background: "#ff5f57" }}></div><div className="mdt" style={{ background: "#febc2e" }}></div><div className="mdt" style={{ background: "#28c840" }}></div></div>
                        <img src="/img-13.webp" alt="Calendar" />
                        <div className="s3cap"><span className="s3cap-tag" style={{ color: "var(--blue)" }}>Tactical Schedule</span><div className="s3cap-title">Agentic Calendar</div><div className="s3cap-body">Each Lion owns its calendar. Mission timelines, infra windows, and personal events unified in one view.</div></div>
                    </div>
                    <div className="s3card">
                        <div className="mac-bar" style={{ borderRadius: "0", marginBottom: "0" }}><div className="mdt" style={{ background: "#ff5f57" }}></div><div className="mdt" style={{ background: "#febc2e" }}></div><div className="mdt" style={{ background: "#28c840" }}></div></div>
                        <img src="/img-14.webp" alt="Workspace" />
                        <div className="s3cap"><span className="s3cap-tag" style={{ color: "var(--green)" }}>Voltron Workspace</span><div className="s3cap-title">KB Collections</div><div className="s3cap-body">Lions auto-create KB collections as they work. Your knowledge base grows with every mission automatically.</div></div>
                    </div>
                </div>

            </div>{/* /screens */}
        </>
    );
}
