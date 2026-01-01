import React from 'react';

export default function Heritage() {
    return (
        <section id="heritage" className="py-32 section-padding max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center text-charcoal">
            <div className="reveal">
                <h3 className="font-nilam text-gold mb-4 tracking-widest">WARISAN BUDAYA</h3>
                <h2 className="font-meurah text-4xl md:text-6xl mb-6 text-emerald-deep">Pusaka Tanah Para Raja</h2>
                <p className="text-charcoal/80 leading-loose mb-6 font-sans">
                    Aceh—tanah yang pernah disebut "Serambi Mekah". Nilam Aceh adalah bintang dalam mahkota perdagangan maritim Asia Tenggara sejak abad ke-15. Kami menjaga tradisi ini tetap hidup, membawa "Emas Hijau" langsung dari pegunungan Aceh ke tangan Anda.
                </p>
                <p className="text-charcoal/80 leading-loose font-sans">
                    Seperti anggur Bordeaux yang hanya sempurna dari daerahnya, Nilam Aceh memiliki <i className="text-gold">terroir</i> unik yang tak dapat ditiru di tempat lain di dunia.
                </p>
                <div className="mt-8 flex gap-4">
                    <div className="border-l-2 border-gold pl-4">
                        <span className="block text-2xl font-meurah text-gold">30%+</span>
                        <span className="text-xs font-nilam text-emerald-deep/60 font-bold">PATCHOULI ALCOHOL</span>
                    </div>
                    <div className="border-l-2 border-gold pl-4">
                        <span className="block text-2xl font-meurah text-gold">700 th</span>
                        <span className="text-xs font-nilam text-emerald-deep/60 font-bold">SEJARAH WARISAN</span>
                    </div>
                </div>
            </div>
            <div className="relative h-[400px] md:h-[600px] glass-card rounded-lg overflow-hidden reveal group">
                <div className="absolute inset-0 flex items-center justify-center z-10">
                    <p className="font-nilam opacity-20 rotate-90 text-4xl tracking-widest whitespace-nowrap">AUTHENTIC ACEH</p>
                </div>
                {/* Abstract visual representation */}
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep to-transparent opacity-60"></div>
            </div>
        </section>
    );
}
