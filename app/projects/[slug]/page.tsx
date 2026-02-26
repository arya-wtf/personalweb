import GlassBadge from '@/components/ui/GlassBadge';
import GlassButton from '@/components/ui/GlassButton';

export default function ProjectDetail() {
    return (
        <div className="pb-24">
            <div className="w-full h-[50vh] min-h-[400px] bg-white/5 border-b border-white/10 relative flex items-end justify-center pb-12">
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/20">Cover Image Placeholder</span>
                </div>
                <div className="relative z-10 text-center max-w-3xl px-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Project Title</h1>
                    <div className="flex flex-wrap justify-center gap-2">
                        <GlassBadge>Next.js</GlassBadge>
                        <GlassBadge>React</GlassBadge>
                        <GlassBadge>Tailwind</GlassBadge>
                    </div>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-6 mt-16">
                <div className="flex items-center justify-between border-b border-white/10 pb-8 mb-8">
                    <div className="text-white/70">Published: Oct 2024</div>
                    <div className="flex gap-4">
                        <GlassButton variant="secondary" className="!py-2 !px-4 !text-sm">GitHub</GlassButton>
                        <GlassButton variant="primary" className="!py-2 !px-4 !text-sm">Live Demo</GlassButton>
                    </div>
                </div>

                <div className="prose prose-invert prose-p:text-white/70 prose-headings:text-white max-w-none">
                    <p>
                        This is a placeholder for the project description and content write-up.
                        Eventually, this will be rendered from Sanity portable text.
                    </p>
                    <h2>Problem Statement</h2>
                    <p>Describe the problem here.</p>
                    <h2>Solution</h2>
                    <p>Describe the solution here.</p>
                </div>
            </div>
        </div>
    )
}
