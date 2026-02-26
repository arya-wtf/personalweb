import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import GlassBadge from '@/components/ui/GlassBadge';
import Link from 'next/link';

const ALL_PROJECTS = [
  { id: '1', title: 'E-Commerce Platform', description: 'A high-performance headless commerce solution built with Next.js and Shopify.', slug: 'ecommerce-platform', category: 'Web App', techStack: ['Next.js', 'React', 'Tailwind'] },
  { id: '2', title: 'Analytics Dashboard', description: 'Real-time data visualization tool for marketing teams to track campaign performance.', slug: 'analytics-dashboard', category: 'SaaS', techStack: ['React', 'D3.js', 'Firebase'] },
  { id: '3', title: 'AI Content Generator', description: 'Wrapper around GPT-4 to help marketers generate blog posts scalable.', slug: 'ai-content-generator', category: 'AI Tool', techStack: ['TypeScript', 'OpenAI', 'Node.js'] },
  { id: '4', title: 'Healthcare Patient Portal', description: 'Secure HIPAA-compliant portal for patients to view records and book appointments.', slug: 'healthcare-portal', category: 'Web App', techStack: ['React Native', 'GraphQL'] },
  { id: '5', title: 'Fintech Mobile App', description: 'Personal finance tracker with budget forecasting and bank account aggregation.', slug: 'fintech-app', category: 'Mobile App', techStack: ['Flutter', 'Dart', 'AWS'] },
];

export default function ProjectsPage() {
  return (
    <div className="py-24 max-w-6xl mx-auto px-6">
      <SectionHeading title="All Projects" subtitle="A comprehensive list of products and side projects I've worked on." />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {ALL_PROJECTS.map((project) => (
          <GlassCard key={project.id} className="flex flex-col h-full hover:bg-white/80 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
              <span className="text-violet-600 text-xs font-semibold uppercase tracking-wider bg-violet-100 px-2 py-1 rounded-full">{project.category}</span>
            </div>
            <p className="text-slate-500 mb-6 flex-grow">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map(tech => (
                <GlassBadge key={tech}>{tech}</GlassBadge>
              ))}
            </div>
            <Link href={`/projects/${project.slug}`} className="text-slate-900 font-medium hover:text-violet-600 transition-colors inline-block mt-auto">
              View Project &rarr;
            </Link>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
