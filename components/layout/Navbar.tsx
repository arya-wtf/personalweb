'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/70 backdrop-blur-md border-b border-white/80 shadow-sm' : 'bg-transparent'}`}>
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tighter text-slate-900">Your Name</Link>
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/projects" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">Projects</Link>
                    <Link href="/blog" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">Blog</Link>
                    <Link href="/contact" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">Contact</Link>
                    <Link href="/contact" className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-4 py-2 rounded-xl shadow-lg shadow-violet-500/30 transition-all text-sm">Hire Me</Link>
                </div>
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-slate-600">
                    <span className="sr-only">Toggle menu</span>
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                    </svg>
                </button>
            </div>
            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-b border-white/80 px-6 py-4 flex flex-col gap-4 shadow-md">
                    <Link href="/projects" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 hover:text-slate-900 font-medium">Projects</Link>
                    <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 hover:text-slate-900 font-medium">Blog</Link>
                    <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 hover:text-slate-900 font-medium">Contact</Link>
                </div>
            )}
        </nav>
    );
}
