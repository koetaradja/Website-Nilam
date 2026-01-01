import React from 'react';

export default function StoryTelling() {
    return (
        <section className="py-24 px-4 bg-sage/20 text-charcoal">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-meurah text-4xl mb-12 text-emerald-deep italic">"Aroma adalah Simfoni"</h2>

                <div className="grid md:grid-cols-2 gap-12 font-nilam text-sm tracking-wide leading-relaxed">
                    <div className="reveal space-y-8">
                        <p className="border-l-2 border-gold pl-6 text-left hover:bg-white/40 p-4 transition duration-500 rounded-r-lg">
                            <span className="block text-gold font-bold mb-2">METAFORA</span>
                            Nilam adalah emas hijau yang tumbuh dari rahim tanah Aceh, memancarkan kemewahan yang abadi.
                        </p>
                        <p className="border-l-2 border-gold pl-6 text-left hover:bg-white/40 p-4 transition duration-500 rounded-r-lg">
                            <span className="block text-gold font-bold mb-2">PERSONIFIKASI</span>
                            Setiap tetes aroma menceritakan kisah para petani yang berbicara kepada tanaman dengan bahasa cinta selama ratusan tahun.
                        </p>
                        <p className="border-l-2 border-gold pl-6 text-left hover:bg-white/40 p-4 transition duration-500 rounded-r-lg">
                            <span className="block text-gold font-bold mb-2">OXYMORON</span>
                            Sebuah <i>Aristocratic Aromatic</i> yang menawarkan keanggunan yang misterius namun membumi.
                        </p>
                    </div>
                    <div className="reveal space-y-8 md:mt-12">
                        <p className="border-l-2 border-gold pl-6 text-left hover:bg-white/40 p-4 transition duration-500 rounded-r-lg">
                            <span className="block text-gold font-bold mb-2">SIMILE</span>
                            Menghirup aromanya seperti membaca novel klasik di perpustakaan tua; menenangkan, dalam, dan penuh makna.
                        </p>
                        <p className="border-l-2 border-gold pl-6 text-left hover:bg-white/40 p-4 transition duration-500 rounded-r-lg">
                            <span className="block text-gold font-bold mb-2">HIPERBOLA</span>
                            Kekuatannya mengalahkan waktu, membawa warisan 700 tahun dalam satu helaan napas yang tak terlupakan.
                        </p>
                        <p className="border-l-2 border-gold pl-6 text-left hover:bg-white/40 p-4 transition duration-500 rounded-r-lg">
                            <span className="block text-gold font-bold mb-2">ANALOGI</span>
                            Seperti anggur Bordeaux yang hanya sempurna dari <i>terroir</i> aslinya, Nilam Aceh tak tertandingi di belahan dunia manapun.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
