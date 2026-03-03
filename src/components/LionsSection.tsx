import Image from 'next/image';

const LionsSection = () => {
    return (
        <>
            {/* ══ ALL LIONS BANNER ══ */}
            <div className="lions-banner" style={{ position: "relative", zIndex: "2" }}>
                <Image src="/img-3.webp" alt="All Five Lion Pilots" width={1920} height={571.5} className="w-full h-auto" />
                <div className="banner-overlay">
                    <div className="banner-text">BLACK &nbsp;·&nbsp; RED &nbsp;·&nbsp; YELLOW &nbsp;·&nbsp; BLUE &nbsp;·&nbsp; GREEN</div>
                    <div className="banner-text" style={{ fontSize: "clamp(.9rem,2vw,1.4rem)" }}>FIVE PILOTS · FIVE LIONS · ONE FORMATION</div>
                </div>
            </div>

            <div className="divider"></div>

            {/* ══ LION AGENTS ══ */}
            <div id="lions" className="sec-head reveal">
                <span className="overline">Your AI Formation</span>
                <h2 className="sec-title">Meet Your <span className="a">5 Lion Agents</span></h2>
                <p className="sec-body">Every Lion specializes in a domain. Together they form an unstoppable AI formation that works for you 24/7 — <strong>always learning, always loyal, never sleeping.</strong></p>
            </div>

            <div className="lions-section">

                {/* BLACK LION */}
                <div className="lion-row black-lion reveal">
                    <div className="lion-art">
                        <Image src="/img-4.webp" alt="Black Lion — Shiro" width={800} height={800} className="w-full h-auto" />
                        <div className="lion-art-overlay"></div>
                    </div>
                    <div className="lion-content">
                        <span className="lion-badge"><span className="lion-dot"></span>Commander &nbsp;·&nbsp; Tier 0 Access</span>
                        <h3 className="lion-name">Black Lion</h3>
                        <div className="lion-pilot">Pilot: Shiro &nbsp;·&nbsp; Mission Commander</div>
                        <p className="lion-desc">The <strong>brain of the Formation</strong>. Black Lion receives your mission brief in plain English, decomposes it into a task graph, assigns each Lion its role, monitors progress, and decides when to ask for your approval. He's never reckless — every complex action <strong>requires consensus before execution.</strong> He also evaluates Ticker signals and decides autonomously when to launch missions while you sleep.</p>
                        <div className="lion-caps">
                            <span className="cap">Mission Planning</span>
                            <span className="cap">Task Decomposition</span>
                            <span className="cap">Consensus Voting</span>
                            <span className="cap">Signal Evaluation</span>
                            <span className="cap">Formation Command</span>
                        </div>
                    </div>
                </div>

                {/* RED LION */}
                <div className="lion-row red-lion rev reveal">
                    <div className="lion-content">
                        <span className="lion-badge"><span className="lion-dot"></span>Executor &nbsp;·&nbsp; Code &amp; Build</span>
                        <h3 className="lion-name">Red Lion</h3>
                        <div className="lion-pilot">Pilot: Keith &nbsp;·&nbsp; Red Lion Executor</div>
                        <p className="lion-desc">Red Lion <strong>writes, tests, and runs your code</strong> inside a secure sandbox. Containerized execution — nothing touches your host system unless you approve it. He can build full applications, debug errors, run CI/CD pipelines, scan ECR for vulnerabilities, and package deployments. <strong>He moves fast, but Yellow Lion watches his every move.</strong></p>
                        <div className="lion-caps">
                            <span className="cap">Code Generation</span>
                            <span className="cap">Sandbox Execution</span>
                            <span className="cap">Debugging</span>
                            <span className="cap">CI/CD Pipelines</span>
                            <span className="cap">ECR Vulnerability Scan</span>
                        </div>
                    </div>
                    <div className="lion-art">
                        <Image src="/img-5.webp" alt="Red Lion — Keith" width={800} height={800} className="w-full h-auto" />
                        <div className="lion-art-overlay"></div>
                    </div>
                </div>

                {/* GREEN LION */}
                <div className="lion-row green-lion reveal">
                    <div className="lion-art">
                        <Image src="/img-6.webp" alt="Green Lion — Pidge" width={800} height={800} className="w-full h-auto" />
                        <div className="lion-art-overlay"></div>
                    </div>
                    <div className="lion-content">
                        <span className="lion-badge"><span className="lion-dot"></span>Intelligence &nbsp;·&nbsp; Always Watching</span>
                        <h3 className="lion-name">Green Lion</h3>
                        <div className="lion-pilot">Pilot: Pidge &nbsp;·&nbsp; Intelligence Specialist</div>
                        <p className="lion-desc">Green Lion <strong>wakes every 5 minutes</strong> to scan your Knowledge Base for new items — added by you or written by other Lions. When she finds something actionable, she signals Black Lion immediately. She's your <strong>always-on research intelligence</strong>: web research, competitive analysis, data synthesis, market mapping — all executed through secure NanoClaw pods with zero side effects.</p>
                        <div className="lion-caps">
                            <span className="cap">KB Watch (5-min)</span>
                            <span className="cap">Web Research</span>
                            <span className="cap">Data Analysis</span>
                            <span className="cap">Market Intelligence</span>
                            <span className="cap">Signal Detection</span>
                        </div>
                    </div>
                </div>

                {/* YELLOW LION */}
                <div className="lion-row yellow-lion rev reveal">

                    <div className="lion-content">
                        <span className="lion-badge"><span className="lion-dot"></span>Guardian &nbsp;·&nbsp; Infrastructure</span>
                        <h3 className="lion-name">Yellow Lion</h3>
                        <div className="lion-pilot">Pilot: Hunk &nbsp;·&nbsp; Infrastructure Guardian</div>
                        <p className="lion-desc">Yellow Lion never lets anything slip past her. She <strong>guards your secrets vault</strong>, monitors AWS health every 10 minutes, watches for cost anomalies hourly, and rolls back any mission that goes wrong. Your credentials are encrypted locally — <strong>never transmitted, never logged, never exposed.</strong> Bank-grade security isn't a marketing claim — it's Yellow Lion's entire existence.</p>
                        <div className="lion-caps">
                            <span className="cap">Secrets Vault</span>
                            <span className="cap">AWS Health Monitor</span>
                            <span className="cap">Cost Anomaly Watch</span>
                            <span className="cap">Auto-Rollback</span>
                            <span className="cap">Blast Radius Control</span>
                        </div>
                    </div>
                    <div className="lion-art">
                        <Image src="/img-7.webp" alt="Yellow Lion — Hunk" width={800} height={800} className="w-full h-auto" />
                        <div className="lion-art-overlay"></div>
                    </div>
                </div>

                {/* BLUE LION */}
                <div className="lion-row blue-lion reveal">
                    <div className="lion-art">
                        <Image src="/img-8.webp" alt="Blue Lion — Lance" width={800} height={800} className="w-full h-auto" />
                        <div className="lion-art-overlay"></div>
                    </div>
                    <div className="lion-content">
                        <span className="lion-badge"><span className="lion-dot"></span>Connector &nbsp;·&nbsp; Integration Layer</span>
                        <h3 className="lion-name">Blue Lion</h3>
                        <div className="lion-pilot">Pilot: Lance &nbsp;·&nbsp; Connection Specialist</div>
                        <p className="lion-desc">Blue Lion is your <strong>bridge to the entire digital world</strong>. He connects Gmail, Slack, Jira, GitHub, Google Calendar, Outlook, and more — all via OAuth, all stored locally by Yellow Lion. He pulses your integrations every 15 minutes, alerts Black Lion if anything goes down, and routes messages, creates calendar events, and pushes commits on your behalf. <strong>58 tools available. 9 MCP servers. One Blue Lion.</strong></p>
                        <div className="lion-caps">
                            <span className="cap">Gmail · Slack · Jira</span>
                            <span className="cap">GitHub · Calendar</span>
                            <span className="cap">58 MCP Tools</span>
                            <span className="cap">OAuth Secure</span>
                            <span className="cap">Integration Pulse</span>
                        </div>
                    </div>
                </div>

            </div>{/* /lions-section */}
        </>
    );
};

export default LionsSection;
