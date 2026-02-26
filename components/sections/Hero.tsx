import GlassButton from '@/components/ui/GlassButton';
import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Hero() {
    return (
        <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-20 relative">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left z-10">
                    <div className="inline-flex items-center gap-2 bg-white/60 border border-slate-200 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm shadow-sm">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                        <span className="text-sm font-medium text-slate-700">Available for opportunities</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-slate-900">
                        Hi, I&apos;m <span className="gradient-text">Your Name</span>
                    </h1>

                    <h2 className="text-2xl md:text-3xl font-semibold text-slate-500 mb-6">
                        Tech Entrepreneur & Developer
                    </h2>

                    <p className="text-lg text-slate-500 max-w-xl mb-10 leading-relaxed">
                        I build modern web applications and solve complex problems with elegant code.
                        Exploring the intersection of design, technology, and business.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mb-12">
                        <GlassButton href="/projects" variant="primary">View My Work</GlassButton>
                        <GlassButton href="/blog" variant="secondary">Read My Blog</GlassButton>
                    </div>

                    <div className="flex items-center gap-6">
                        <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors">
                            <span className="sr-only">GitHub</span>
                            <Github className="w-6 h-6" />
                        </a>
                        <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors">
                            <span className="sr-only">LinkedIn</span>
                            <Linkedin className="w-6 h-6" />
                        </a>
                        <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors">
                            <span className="sr-only">Twitter</span>
                            <Twitter className="w-6 h-6" />
                        </a>
                    </div>
                </div>

                <div className="hidden lg:flex justify-center relative">
                    <div className="w-80 h-80 rounded-[2rem] border border-white/80 bg-white/60 backdrop-blur-xl shadow-2xl shadow-slate-200/50 overflow-hidden relative z-10 flex items-center justify-center rotate-3 transition-transform hover:rotate-0 duration-500">
                        <span className="text-slate-400 text-lg">Profile Photo</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
