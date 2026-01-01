import React from 'react';

export default function Features() {
    return (
        <section id="sains" className="py-24 bg-emerald-deep/10 text-white">
            <div className="max-w-7xl mx-auto text-center mb-16">
                <h2 className="font-meurah text-5xl mb-4 text-gold-gradient">Tiga Pilar Kesempurnaan</h2>
                <div className="h-px w-20 bg-gold mx-auto"></div>
            </div>
            <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-4">
                {/* Card 1 */}
                <div className="glass-card p-10 rounded-xl hover:bg-emerald-deep/60 transition duration-500 group">
                    <div className="text-gold mb-6 group-hover:scale-110 transition duration-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                    </div>
                    <h3 className="font-meurah text-2xl mb-4 text-gold">Kualitas Premium</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Patchouli Alcohol {'>'} 30%. Melampaui standar dunia. Jika nilam biasa adalah melodi, kami adalah simfoni yang menggetarkan jiwa.
                    </p>
                </div>
                {/* Card 2 */}
                <div className="glass-card p-10 rounded-xl hover:bg-emerald-deep/60 transition duration-500 group">
                    <div className="text-gold mb-6 group-hover:scale-110 transition duration-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h3 className="font-meurah text-2xl mb-4 text-gold">Warisan Hidup</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Dirawat oleh keturunan langsung petani yang telah menjaga nilam selama 300 tahun lebih. Tradisi yang berakar kuat.
                    </p>
                </div>
                {/* Card 3 */}
                <div className="glass-card p-10 rounded-xl hover:bg-emerald-deep/60 transition duration-500 group">
                    <div className="text-gold mb-6 group-hover:scale-110 transition duration-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.644.322a6 6 0 01-3.86.517l-2.387-.477a2 2 0 00-1.022.547l-1.168 1.168a2 2 0 000 2.828l1.168 1.168a2 2 0 002.828 0l1.168-1.168a2 2 0 00.547-1.022l.477-2.387a6 6 0 01.517-3.86l.322-.644a6 6 0 01.517-3.86l-.477-2.387a2 2 0 00-.547-1.022l-1.168-1.168a2 2 0 00-2.828 0l-1.168 1.168a2 2 0 000 2.828l1.168 1.168z" />
                        </svg>
                    </div>
                    <h3 className="font-meurah text-2xl mb-4 text-gold">Sains Modern</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Didukung penelitian ribuan jam. Teruji secara klinis memiliki aktivitas antioksidan 3.2x lebih kuat.
                    </p>
                </div>
            </div>
        </section>
    );
}
