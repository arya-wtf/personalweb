export default function GlassCard({ children, className = '' }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={`bg-white/60 backdrop-blur-xl border border-white/80 rounded-2xl shadow-2xl shadow-slate-200/50 hover:scale-[1.02] hover:bg-white/80 transition-all duration-200 p-6 ${className}`}>
            {children}
        </div>
    );
}
