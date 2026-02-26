export default function BackgroundGradient() {
    return (
        <div className="fixed inset-0 pointer-events-none select-none z-[-1] overflow-hidden">
            <div className="absolute w-96 h-96 bg-rose-400/20 blur-3xl top-20 left-10 rounded-full" />
            <div className="absolute w-96 h-96 bg-sky-400/20 blur-3xl top-40 right-10 rounded-full" />
            <div className="absolute w-64 h-64 bg-violet-400/20 blur-3xl bottom-20 left-1/2 -translate-x-1/2 rounded-full" />
        </div>
    );
}
