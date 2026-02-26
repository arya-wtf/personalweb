import { Calendar, Clock } from 'lucide-react';

export default function BlogPost() {
    return (
        <div className="pb-24 pt-12">
            <article className="max-w-3xl mx-auto px-6">
                <header className="mb-12 text-center">
                    <span className="text-violet-400 text-sm font-semibold uppercase tracking-wider mb-4 block">Engineering</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">Post Title Placeholder</h1>
                    <div className="flex items-center justify-center gap-6 text-sm text-white/50">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-white/10 overflow-hidden" />
                            <span>Your Name</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            <span>Oct 12, 2024</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            <span>5 min read</span>
                        </div>
                    </div>
                </header>

                <div className="aspect-[21/9] w-full bg-white/5 border border-white/10 rounded-2xl mb-12 flex items-center justify-center">
                    <span className="text-white/20">Cover Image</span>
                </div>

                <div className="prose prose-invert prose-p:text-white/70 prose-headings:text-white max-w-none prose-a:text-violet-400 hover:prose-a:text-violet-300">
                    <p>
                        This is a placeholder for the blog post content. Ultimately, it will render Portable Text from Sanity.
                    </p>
                    <h2>A New Heading</h2>
                    <p>More text goes here.</p>
                </div>
            </article>
        </div>
    )
}
