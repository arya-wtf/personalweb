export default function GlassBadge({ children, className = '' }: { children: React.ReactNode, className?: string }) {
    return (
        <span className={`bg-violet-100 border border-violet-200 text-violet-700 text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap ${className}`}>
            {children}
        </span>
    );
}
