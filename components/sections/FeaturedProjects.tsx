import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import GlassBadge from '@/components/ui/GlassBadge';
import Link from 'next/link';

const MOCK_PROJECTS = [
    { id: '1', title: 'E-Commerce Platform', description: 'A high-performance headless commerce solution built with Next.js and Shopify.', slugs: 'ecommerce-platform', techStack: ['Next.js', 'React', 'Tailwind'] },
    { id: '2', title: 'Analytics Dashboard', description: 'Real-time data visualization tool for marketing teams to track campaign performance.', slugs: 'analytics-dashboard', techStack: ['React', 'D3.js', 'Firebase'] },
    { id: '3', title: 'AI Content Generator', description: 'Wrapper around GPT-4 to help marketers generate blog posts scalable.', slugs: 'ai-content-generator', techStack: ['TypeScript', 'OpenAI', 'Node.js'] },
]

export default function FeaturedProjects() {
    return (
        <section className="py-24 relative" id="projects">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                    <SectionHeading title="Featured Projects" subtitle="Some of the recent work I'm most proud of." className="mb-0" />
                    <Link href="/projects" className="text-violet-600 hover:text-indigo-600 transition-colors font-medium mt-4 md:mt-0 flex items-center gap-2">
                        View All Projects
                        <span aria-hidden="true">&rarr;</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MOCK_PROJECTS.map((project) => (
                        <GlassCard key={project.id} className="flex flex-col h-full hover:bg-white/80 transition-colors">
                            <div className="aspect-video bg-slate-100/50 rounded-xl mb-6 flex items-center justify-center border border-slate-200">
                                <span className="text-slate-400">Project Image</span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                            <p className="text-slate-500 mb-6 flex-grow">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.techStack.map(tech => (
                                    <GlassBadge key={tech}>{tech}</GlassBadge>
                                ))}
                            </div>
                            <Link href={`/projects/${project.slugs}`} className="text-slate-900 font-medium hover:text-violet-600 transition-colors inline-block mt-auto">
                                View Project &rarr;
                            </Link>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    )
}
