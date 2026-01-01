import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
    const comp = useRef();

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".hero-anim", {
                y: 100,
                opacity: 0,
                duration: 1.5,
                stagger: 0.2,
                ease: "power4.out"
            });
        }, comp);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={comp} className="h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden text-emerald-deep">
            <div className="z-10">
                <h1 className="hero-anim font-meurah text-[clamp(4rem,12vw,9rem)] leading-[0.9] text-gold-gradient mb-4 drop-shadow-sm">MEURAH</h1>
                <p className="hero-anim font-nilam mb-8 tracking-[0.8em] text-sm md:text-base font-bold text-emerald-deep">NILAM</p>
                <div className="hero-anim h-px w-24 bg-gold mx-auto mb-8"></div>
                <h2 className="hero-anim text-xl md:text-2xl font-light italic opacity-90 mb-6 tracking-widest font-serif text-emerald-deep">The Aristocratic Aromatic</h2>
                <p className="hero-anim max-w-xl mx-auto text-charcoal opacity-80 text-sm leading-relaxed mb-10 font-sans font-medium">
                    Aroma Bangsawan yang Mengharumkan Dunia. Di setiap tetes MEURAH NILAM, terpendam kisah 700 tahun warisan emas hijau Aceh.
                </p>
                <button className="hero-anim font-nilam border border-emerald-deep text-emerald-deep px-8 py-4 hover:bg-emerald-deep hover:text-white transition-all duration-500 tracking-widest text-xs font-bold">
                    JELAJAHI PUSAKA
                </button>
            </div>
        </section>
    );
}
