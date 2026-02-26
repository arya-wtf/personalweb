import React from 'react';

type GlassInputProps = React.InputHTMLAttributes<HTMLInputElement> & React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    isTextarea?: boolean;
};

export default function GlassInput({ isTextarea = false, className = '', ...props }: GlassInputProps) {
    const baseStyle = "bg-white/50 border border-slate-200 focus:border-violet-500 rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-400 backdrop-blur-sm outline-none transition-colors duration-200 w-full";

    if (isTextarea) {
        return <textarea className={`${baseStyle} ${className}`} {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} />;
    }
    return <input className={`${baseStyle} ${className}`} {...(props as React.InputHTMLAttributes<HTMLInputElement>)} />;
}
