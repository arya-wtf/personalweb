export default function SectionHeading({ title, subtitle, className = '' }: { title: string, subtitle?: string, className?: string }) {
    return (
        <div className={`mb-12 ${className}`}>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">{title}</h2>
            {subtitle && <p className="text-slate-500 text-lg max-w-2xl">{subtitle}</p>}
        </div>
    );
}
