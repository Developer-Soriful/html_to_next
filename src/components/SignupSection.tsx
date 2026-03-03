export default function SignupSection() {
    return (
        <>
            <div className="divider"></div>

            {/* ══ SIGNUP STEPS ══ */}
            <div id="signup" className="sec-head reveal">
                <span className="overline">Get Started</span>
                <h2 className="sec-title">Four Steps to <span className="a">Your Castle</span></h2>
            </div>

            <div className="steps-wrap reveal">
                <div className="sg">
                    <div className="sb"><span className="sn">01</span><div className="st">Create Account</div><div className="sbody">Sign up at <strong>actionboard.ai</strong>. Your castle name and Action Graph provisioned instantly.</div><div className="sc"></div></div>
                    <div className="sb"><span className="sn">02</span><div className="st">Download App</div><div className="sbody">Install Voltron Castle for your OS. Neural Link handshake runs automatically in under 3 minutes.</div><div className="sc"></div></div>
                    <div className="sb"><span className="sn">03</span><div className="st">Activate Lions</div><div className="sbody">All 5 Lions come online. Connect Gmail in 90 seconds. Blue Lion handles all OAuth flows.</div><div className="sc"></div></div>
                    <div className="sb"><span className="sn">04</span><div className="st">First Mission</div><div className="sbody">Type your goal. Black Lion decomposes it. The Formation executes. <strong>You&apos;re a Paladin.</strong></div></div>
                </div>
            </div>
        </>
    );
}
