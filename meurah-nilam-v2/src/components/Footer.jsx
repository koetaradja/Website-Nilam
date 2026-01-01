import React from 'react';

export default function Footer() {
    return (
        <footer id="kontak" className="py-20 border-t border-gold/20 text-center text-white bg-charcoal relative z-10">
            <div className="max-w-2xl mx-auto px-4">
                <h2 className="font-meurah text-4xl mb-4 text-gold">MEURAH NILAM</h2>
                <p className="font-nilam text-gold mb-10 tracking-[0.5em] text-xs">The Aristocratic Aromatic</p>
                <div className="flex justify-center space-x-8 mb-12 font-nilam text-xs tracking-widest">
                    <a href="#" className="opacity-50 hover:opacity-100 hover:text-gold transition">INSTAGRAM</a>
                    <a href="#" className="opacity-50 hover:opacity-100 hover:text-gold transition">WHATSAPP</a>
                    <a href="#" className="opacity-50 hover:opacity-100 hover:text-gold transition">EMAIL</a>
                </div>
                <p className="text-[10px] uppercase tracking-[0.3em] opacity-30 font-sans">
                    &copy; 2025 Meurah Nilam. Seluruh Hak Cipta Dilindungi. <br />
                    Aceh, Indonesia.
                </p>
            </div>
        </footer>
    );
}
