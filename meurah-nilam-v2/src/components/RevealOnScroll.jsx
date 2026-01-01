import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RevealOnScroll({ children, className = "" }) {
    const el = useRef();

    useLayoutEffect(() => {
        // Only animate if element exists
        if (!el.current) return;

        let ctx = gsap.context(() => {
            gsap.fromTo(el.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el.current,
                        start: "top 85%", // Animate when top of element hits 85% of viewport height
                    }
                }
            );
        }, el);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={el} className={className}>
            {children}
        </div>
    );
}
