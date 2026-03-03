export default function DownloadSection() {
    return (
        <>
            <div className="divider"></div>

            {/* ══ DOWNLOAD ══ */}
            <div id="download" className="sec-head reveal">
                <span className="overline">Free Download</span>
                <h2 className="sec-title">Download <span className="a">Voltron Castle</span></h2>
                <p className="sec-body">Your hardware. Your data. Your castle. Runs locally — no cloud required.</p>
            </div>

            <div className="dl-wrap reveal">
                <div className="dlg">
                    <div className="dlb"><span className="dlos">🍎</span><h3 className="dlt">macOS</h3><span className="dlv">v2.0.1 · Apple Silicon + Intel</span><p style={{ fontSize: ".9rem", color: "var(--muted)", fontWeight: "300", marginBottom: "1.5rem" }}>Optimized for Mac Mini Pro M4. Full local inference, no cloud dependency.</p><a href="#" className="dlbtn">Download .dmg</a></div>
                    <div className="dlb"><span className="dlos">🪟</span><h3 className="dlt">Windows</h3><span className="dlv">v2.0.1 · x64 · RTX Ready</span><p style={{ fontSize: ".9rem", color: "var(--muted)", fontWeight: "300", marginBottom: "1.5rem" }}>Full CUDA support for NVIDIA DGX Spark. Runs all 5 Lions natively on RTX hardware.</p><a href="#" className="dlbtn">Download .exe</a></div>
                    <div className="dlb"><span className="dlos">🐧</span><h3 className="dlt">Linux</h3><span className="dlv">v2.0.1 · Ubuntu 22.04+</span><p style={{ fontSize: ".9rem", color: "var(--muted)", fontWeight: "300", marginBottom: "1.5rem" }}>DGX Spark native builds + Docker image available for containerized deployment.</p><a href="#" className="dlbtn">Download .deb</a></div>
                </div>
            </div>
        </>
    );
}
