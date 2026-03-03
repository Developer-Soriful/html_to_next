"use client";

import { useEffect, useRef } from "react";

export default function Starfield() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const c = canvasRef.current;
        if (!c) return;

        const ctx = c.getContext("2d");
        if (!ctx) return;

        let s: { x: number; y: number; r: number; a: number; sp: number; d: number }[] = [];
        let W: number, H: number;
        let animationFrameId: number;

        const resize = () => {
            W = c.width = window.innerWidth;
            H = c.height = window.innerHeight;
        };

        const make = () => {
            s = [];
            for (let i = 0; i < 220; i++) {
                s.push({
                    x: Math.random() * W,
                    y: Math.random() * H,
                    r: Math.random() * 1.3 + 0.15,
                    a: Math.random(),
                    sp: Math.random() * 0.25 + 0.04,
                    d: Math.random() > 0.5 ? 1 : -1,
                });
            }
        };

        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            s.forEach((p) => {
                p.a += p.sp * 0.01 * p.d;
                if (p.a > 1 || p.a < 0) p.d *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(180,200,255,${p.a * 0.55})`;
                ctx.fill();
            });
            animationFrameId = requestAnimationFrame(draw);
        };

        resize();
        make();
        draw();

        const handleResize = () => {
            resize();
            make();
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas id="stars" ref={canvasRef} />;
}
