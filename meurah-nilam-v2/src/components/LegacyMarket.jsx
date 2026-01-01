import React from 'react';
import RevealOnScroll from './RevealOnScroll';

export default function LegacyMarket() {
    return (
        <section className="py-24 bg-emerald-deep text-cream">
            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">

                {/* History Column */}
                <RevealOnScroll>
                    <h3 className="font-nilam text-gold mb-4 tracking-widest">JEJAK SEJARAH</h3>
                    <h2 className="font-meurah text-4xl lg:text-5xl mb-8 leading-tight">700 Tahun Wangi Kesultanan</h2>

                    <div className="relative pl-8 border-l border-gold/30 space-y-12">
                        <div className="relative">
                            <span className="absolute -left-[41px] top-0 w-5 h-5 bg-gold rounded-full border-4 border-emerald-deep"></span>
                            <h4 className="font-meurah text-2xl text-gold mb-2">Abad ke-15</h4>
                            <p className="text-sm font-sans opacity-80 leading-relaxed">
                                Nilam Aceh menjadi komoditas primadona dalam perdagangan maritim, dijuluki "Emas Hijau" yang diburu pedagang Eropa dan Timur Tengah.
                            </p>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-[41px] top-0 w-5 h-5 bg-gold rounded-full border-4 border-emerald-deep"></span>
                            <h4 className="font-meurah text-2xl text-gold mb-2">Abad ke-18</h4>
                            <p className="text-sm font-sans opacity-80 leading-relaxed">
                                Minyak nilam menjadi bahan wajib parfum bangsawan Prancis untuk memberikan aroma *earthy* yang mewah dan tahan lama pada kain sutra dan kashmere.
                            </p>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-[41px] top-0 w-5 h-5 bg-sage rounded-full border-4 border-emerald-deep"></span>
                            <h4 className="font-meurah text-2xl text-sage mb-2">Era Modern</h4>
                            <p className="text-sm font-sans opacity-80 leading-relaxed">
                                Dijaga oleh keluarga petani dengan tradisi lebih dari 300 tahun, memastikan kemurnian genetika tanaman tetap asli tanpa modifikasi.
                            </p>
                        </div>
                    </div>
                </RevealOnScroll>

                {/* Market Column */}
                <RevealOnScroll className="bg-white/5 p-10 rounded-xl backdrop-blur-sm border border-white/10">
                    <h3 className="font-nilam text-gold mb-8 tracking-widest text-center">NILAI INVESTASI</h3>

                    <div className="grid grid-cols-2 gap-8 mb-10 text-center">
                        <div>
                            <p className="font-meurah text-5xl mb-2 text-white">45+</p>
                            <p className="font-nilam text-xs tracking-widest text-gold">NEGARA DISTRIBUSI</p>
                        </div>
                        <div>
                            <p className="font-meurah text-5xl mb-2 text-white">4.9</p>
                            <p className="font-nilam text-xs tracking-widest text-gold">RATING REVIEW</p>
                        </div>
                    </div>

                    <div className="bg-emerald-deep/50 p-6 rounded-lg border border-gold/20 mb-6">
                        <div className="flex justify-between mb-2">
                            <span className="font-meurah text-xl text-white">Kenaikan Nilai</span>
                            <span className="font-bold text-gold">+20% / Tahun</span>
                        </div>
                        <p className="text-xs opacity-70 mb-4 font-sans">
                            Edisi Heritage Collection secara konsisten mengalami kenaikan nilai pasar sekunder sebesar 15-20% setiap tahunnya.
                        </p>
                        <div className="w-full bg-charcoal/50 h-2 rounded-full overflow-hidden">
                            <div className="bg-gradient-to-r from-gold to-yellow-400 h-full w-[20%] animate-pulse"></div>
                        </div>
                    </div>

                    <div className="text-center">
                        <p className="text-sm font-sans opacity-60 mb-4">Waiting List saat ini: <span className="text-white font-bold">3 - 6 Bulan</span></p>
                        <button className="w-full py-4 border border-gold text-gold hover:bg-gold hover:text-charcoal transition duration-300 font-nilam text-xs tracking-widest font-bold">
                            GABUNG WAITLIST
                        </button>
                    </div>
                </RevealOnScroll>

            </div>
        </section>
    );
}
