import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import GlassBadge from '@/components/ui/GlassBadge';

const SKILLS = [
  "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
  "Tailwind CSS", "Sanity CMS", "GraphQL", "Figma", "Docker"
];

export default function About() {
  return (
    <section className="py-24 relative" id="about">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading title="About Me" subtitle="A brief look into my background and the technologies I work with." />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          <GlassCard className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Background</h3>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                I am a software engineer with a passion for building high-quality, scalable web applications.
                With over a decade of experience in the tech industry, I have worked across the stack,
                from designing beautiful user interfaces to architecting robust backend systems.
              </p>
              <p>
                I enjoy transforming complex problems into simple, intuitive solutions. Right now,
                I&apos;m focused on creating elegant experiences using the modern React ecosystem.
              </p>
            </div>
          </GlassCard>

          <div className="flex flex-col">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 px-2">Tech Stack & Tools</h3>
            <div className="flex flex-wrap gap-3">
              {SKILLS.map((skill) => (
                <GlassBadge key={skill} className="px-4 py-3 text-sm shadow-sm hover:shadow-md transition-shadow">{skill}</GlassBadge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

