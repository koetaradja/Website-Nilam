import React from 'react';

export default function ScienceFacts() {
    return (
        <section id="fakta" className="py-32 bg-white relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-deep/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-20">
                    <h3 className="font-nilam text-gold mb-4 tracking-widest">BUKTI ILMIAH</h3>
                    <h2 className="font-meurah text-5xl text-emerald-deep">Lebih Dari Sekadar Aroma</h2>
                    <div className="h-px w-24 bg-gold mx-auto mt-8"></div>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Column 1: Chemical Composition */}
                    <div className="bg-cream p-8 rounded-2xl shadow-sm border border-emerald-deep/10 hover:shadow-lg transition duration-500 group">
                        <h3 className="font-meurah text-3xl text-emerald-deep mb-6 group-hover:text-gold transition-colors">Komposisi Superior</h3>
                        <ul className="space-y-6 font-sans text-charcoal/80">
                            <li className="flex items-start">
                                <span className="text-4xl font-bold text-gold mr-4 leading-none">30%</span>
                                <div>
                                    <strong className="block text-emerald-deep mb-1">Patchouli Alcohol</strong>
                                    <span className="text-sm">Jauh di atas standar pasar (25%). Molekul utama penentu kualitas aroma.</span>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <span className="text-4xl font-bold text-gold mr-4 leading-none">3.2x</span>
                                <div>
                                    <strong className="block text-emerald-deep mb-1">Kekuatan Antioksidan</strong>
                                    <span className="text-sm">Lebih kuat dibandingkan varietas nilam dari daerah lain.</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Column 2: Health Benefits */}
                    <div className="bg-emerald-deep text-white p-8 rounded-2xl shadow-xl transform lg:-translate-y-8">
                        <h3 className="font-meurah text-3xl mb-6 text-gold">Manfaat Kesehatan</h3>
                        <div className="space-y-6 font-sans">
                            <div className="border-b border-white/10 pb-4">
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-bold">Relaksasi Mendalam</span>
                                    <span className="text-gold font-mono">15m = 30m Meditasi</span>
                                </div>
                                <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
                                    <div className="bg-gold h-full w-[85%]"></div>
                                </div>
                                <p className="text-xs mt-2 opacity-70">Inhalasi selama 15 menit setara dengan efek relaksasi meditasi selama 30 menit.</p>
                            </div>

                            <div className="border-b border-white/10 pb-4">
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-bold">Anti-Aging</span>
                                    <span className="text-gold font-mono">-30% Garis Halus</span>
                                </div>
                                <p className="text-xs mt-2 opacity-70">Uji klinis menunjukkan pengurangan garis halus wajah dalam 8 minggu pemakaian rutin.</p>
                            </div>

                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-bold">Imunitas</span>
                                    <span className="text-gold font-mono">+28% NK Cell</span>
                                </div>
                                <p className="text-xs mt-2 opacity-70">Meningkatkan aktivitas Natural Killer cells untuk pertahanan tubuh.</p>
                            </div>
                        </div>
                    </div>

                    {/* Column 3: Clinical Data */}
                    <div className="bg-cream p-8 rounded-2xl shadow-sm border border-emerald-deep/10 hover:shadow-lg transition duration-500 group">
                        <h3 className="font-meurah text-3xl text-emerald-deep mb-6 group-hover:text-gold transition-colors">Data Klinis</h3>
                        <ul className="space-y-6 font-sans text-charcoal/80">
                            <li className="flex items-start">
                                <span className="text-4xl font-bold text-sage mr-4 leading-none">97%</span>
                                <div>
                                    <strong className="block text-emerald-deep mb-1">Antibiofilm Kill Rate</strong>
                                    <span className="text-sm">Efektif membasmi bakteri resisten yang membentuk lapisan pelindung.</span>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <span className="text-4xl font-bold text-sage mr-4 leading-none">87%</span>
                                <div>
                                    <strong className="block text-emerald-deep mb-1">Superioritas Higienis</strong>
                                    <span className="text-sm">Mengalahkan efektivitas produk hand sanitizer komersial dalam uji lab.</span>
                                </div>
                            </li>
                            <li className="pt-4 border-t border-emerald-deep/10">
                                <p className="text-xs italic text-emerald-deep/60">
                                    *Didukung oleh 47+ studi peer-reviewed dari universitas terkemuka dunia.
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
