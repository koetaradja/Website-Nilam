import React from 'react';

export default function Navbar() {
    return (
        <nav className="fixed w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-normal text-emerald-deep">
            <div className="flex flex-col">
                <span className="font-meurah text-2xl">MEURAH</span>
                <span className="font-nilam tracking-[0.4em]">NILAM</span>
            </div>
            <div className="hidden md:flex space-x-8 font-nilam text-[10px] tracking-[0.3em] font-medium">
                <a href="#heritage" className="hover:text-gold transition duration-300">WARISAN</a>
                <a href="#koleksi" className="hover:text-gold transition duration-300">KOLEKSI</a>
                <a href="#sains" className="hover:text-gold transition duration-300">SAINS</a>
                <a href="#fakta" className="hover:text-gold transition duration-300">FAKTA</a>
                <a href="#kontak" className="border border-emerald-deep px-4 py-2 hover:bg-emerald-deep hover:text-white transition duration-300">PESAN SEKARANG</a>
            </div>
        </nav>
    );
}
