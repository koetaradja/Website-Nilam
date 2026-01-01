import React, { useState } from 'react';

export default function ProductPricing() {
    const [sampleVolume, setSampleVolume] = useState(10); // Default 10ml

    // Pricing Constants
    const PRICE_PER_LITER = 1270000;
    const BARREL_VOLUME_LITERS = 209;
    const SAMPLE_MARKUP = 1.5;
    const MAX_SAMPLE_VOLUME = 50;

    // Derived Calculations
    const pricePerMl = PRICE_PER_LITER / 1000;
    const samplePricePerMl = pricePerMl * SAMPLE_MARKUP;

    const samplePrice = Math.round(sampleVolume * samplePricePerMl);
    const barrelPrice = BARREL_VOLUME_LITERS * PRICE_PER_LITER;

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);
    };

    return (
        <section id="koleksi" className="py-24 px-4 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h3 className="font-nilam text-gold mb-4 tracking-widest">KOLEKSI & HARGA</h3>
                <h2 className="font-meurah text-5xl text-emerald-deep">Investasi Aromatik</h2>
                <div className="h-px w-24 bg-gold mx-auto mt-8"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* 1 LITER PRODUCT */}
                <div className="glass-card p-8 rounded-xl flex flex-col items-center text-center transform hover:-translate-y-2 duration-300 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 bg-gold/20 text-gold text-[10px] px-3 py-1 font-nilam tracking-widest font-bold">BEST SELLER</div>
                    <div className="w-full aspect-square bg-emerald-deep/5 rounded-full mb-6 flex items-center justify-center border border-gold/10 group-hover:border-gold/50 transition-all">
                        <span className="font-meurah text-4xl text-emerald-deep/50">1L</span>
                    </div>
                    <h3 className="font-meurah text-2xl text-emerald-deep mb-2">Pure Concentrate</h3>
                    <p className="font-nilam text-xs text-charcoal/60 mb-6 tracking-widest">1 LITER / 1000 ML</p>
                    <div className="mt-auto">
                        <p className="text-gold text-2xl font-bold mb-4">{formatCurrency(PRICE_PER_LITER)}</p>
                        <button className="w-full border border-gold text-gold py-3 px-6 hover:bg-gold hover:text-white transition-colors font-nilam text-xs tracking-widest font-bold">
                            BELI SEKARANG
                        </button>
                    </div>
                </div>

                {/* 1 BARREL PRODUCT */}
                <div className="glass-card p-8 rounded-xl flex flex-col items-center text-center transform hover:-translate-y-2 duration-300 group">
                    <div className="w-full aspect-square bg-emerald-deep/5 rounded-full mb-6 flex items-center justify-center border border-gold/10 group-hover:border-gold/50 transition-all">
                        <span className="font-meurah text-4xl text-emerald-deep/50">Drum</span>
                    </div>
                    <h3 className="font-meurah text-2xl text-emerald-deep mb-2">Industrial Grade</h3>
                    <p className="font-nilam text-xs text-charcoal/60 mb-6 tracking-widest">1 BARREL ({BARREL_VOLUME_LITERS} LITERS)</p>
                    <div className="mt-auto">
                        <p className="text-gold text-xl font-bold mb-4 whitespace-nowrap">{formatCurrency(barrelPrice)}</p>
                        <button className="w-full border border-gold text-gold py-3 px-6 hover:bg-gold hover:text-white transition-colors font-nilam text-xs tracking-widest font-bold">
                            BELI SEKARANG
                        </button>
                    </div>
                </div>

                {/* CUSTOM SAMPLE */}
                <div className="p-8 rounded-xl flex flex-col items-center text-center transform hover:-translate-y-2 duration-300 group border-gold border-2 lg:scale-105 z-10 bg-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full text-center bg-gold text-white text-[10px] py-1 font-nilam tracking-widest font-bold">CUSTOM SAMPLE</div>
                    <div className="w-full aspect-square bg-emerald-deep/5 rounded-full mb-6 flex items-center justify-center border border-gold/10 group-hover:border-gold/50 transition-all mt-4">
                        <span className="font-meurah text-4xl text-emerald-deep/50">{sampleVolume}ml</span>
                    </div>
                    <h3 className="font-meurah text-2xl text-emerald-deep mb-2">Discovery Set</h3>
                    <p className="font-nilam text-xs text-charcoal/60 mb-6 tracking-widest">CUSTOM SIZE (MAX 50ML)</p>

                    <div className="w-full mb-4">
                        <input
                            type="range"
                            min="1"
                            max={MAX_SAMPLE_VOLUME}
                            value={sampleVolume}
                            onChange={(e) => setSampleVolume(Number(e.target.value))}
                            className="w-full accent-gold h-1 bg-gray-200 appearance-none rounded-lg cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-charcoal/50 mt-2 font-mono">
                            <span>1ml</span>
                            <span>{sampleVolume}ml selected</span>
                            <span>{MAX_SAMPLE_VOLUME}ml</span>
                        </div>
                    </div>

                    <div className="mt-auto w-full">
                        <p className="text-gold text-2xl font-bold mb-4">{formatCurrency(samplePrice)}</p>
                        <button className="w-full bg-gold text-white py-3 px-6 hover:bg-emerald-deep transition-colors font-nilam text-xs tracking-widest font-bold">
                            ORDER SAMPLE
                        </button>
                    </div>
                </div>

                {/* BULK / WHOLESALE */}
                <div className="glass-card p-8 rounded-xl flex flex-col items-center text-center transform hover:-translate-y-2 duration-300 group">
                    <div className="w-full aspect-square bg-emerald-deep/5 rounded-full mb-6 flex items-center justify-center border border-gold/10 group-hover:border-gold/50 transition-all">
                        <span className="font-meurah text-4xl text-emerald-deep/50">Bulk</span>
                    </div>
                    <h3 className="font-meurah text-2xl text-emerald-deep mb-2">Partner & Export</h3>
                    <p className="font-nilam text-xs text-charcoal/60 mb-6 tracking-widest">{">"} 1 BARREL</p>
                    <div className="mt-auto">
                        <div className="h-[32px] mb-4 flex items-center justify-center">
                            <p className="text-charcoal/50 text-sm italic">Harga Khusus</p>
                        </div>
                        <button className="w-full border border-charcoal/20 text-charcoal py-3 px-6 hover:border-gold hover:text-gold transition-colors font-nilam text-xs tracking-widest font-bold">
                            HUBUNGI AGEN
                        </button>
                        <p className="text-[10px] text-charcoal/40 mt-3 leading-tight">
                            Untuk pemesanan dalam skala besar, silakan kontak tim ekspor kami.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}
