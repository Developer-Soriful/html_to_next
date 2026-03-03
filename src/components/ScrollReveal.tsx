"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
    useEffect(() => {
        const els = document.querySelectorAll(".reveal");

        // We can run this only when the DOM has the reveal elements populated.
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add("vis");
                    io.unobserve(e.target);
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: "0px 0px -30px 0px"
        });

        els.forEach((el) => io.observe(el));

        return () => {
            els.forEach((el) => io.unobserve(el));
            io.disconnect();
        };
    }, []);

    return null; // This is a logic-only component injected high in the tree
}
