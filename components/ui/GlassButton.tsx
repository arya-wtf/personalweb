import React from 'react';
import Link from 'next/link';

export default function GlassButton({
    children,
    variant = 'primary',
    href,
    className = '',
    ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary',
    href?: string
}) {
    const baseStyle = "inline-flex items-center justify-center font-semibold px-6 py-3 rounded-xl transition-all duration-200 active:scale-95";
    const primaryStyle = "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/30";
    const secondaryStyle = "bg-white/50 hover:bg-white/80 border border-white/80 text-slate-900 backdrop-blur-sm";

    const combinedClassName = `${baseStyle} ${variant === 'primary' ? primaryStyle : secondaryStyle} ${className}`;

    if (href) {
        return (
            <Link href={href} className={combinedClassName}>
                {children}
            </Link>
        );
    }

    return (
        <button className={combinedClassName} {...props}>
            {children}
        </button>
    );
}
