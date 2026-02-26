import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 py-12 mt-24 relative z-10 w-full bg-white/30 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div>
                    <h3 className="text-xl font-bold mb-4 tracking-tighter text-slate-900">Your Name</h3>
                    <p className="text-slate-500 text-sm">Built with Next.js and Sanity</p>
                </div>
                <div>
                    <h4 className="font-medium text-slate-900 mb-4">Navigation</h4>
                    <ul className="flex flex-col gap-2 text-sm text-slate-500">
                        <li><Link href="/" className="hover:text-slate-900 transition-colors">Home</Link></li>
                        <li><Link href="/projects" className="hover:text-slate-900 transition-colors">Projects</Link></li>
                        <li><Link href="/blog" className="hover:text-slate-900 transition-colors">Blog</Link></li>
                        <li><Link href="/contact" className="hover:text-slate-900 transition-colors">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-medium text-slate-900 mb-4">Social</h4>
                    <ul className="flex flex-col gap-2 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-slate-900 transition-colors">GitHub</a></li>
                        <li><a href="#" className="hover:text-slate-900 transition-colors">LinkedIn</a></li>
                        <li><a href="#" className="hover:text-slate-900 transition-colors">Twitter</a></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-6xl mx-auto px-6 text-center text-sm text-slate-400 border-t border-slate-200 pt-8">
                © {new Date().getFullYear()} Your Name · All rights reserved
            </div>
        </footer>
    );
}
