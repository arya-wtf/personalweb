import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';

const MOCK_POSTS = [
    { id: '1', title: 'Building a Design System with Tailwind CSS', excerpt: 'Learn how to create a scalable design system using Tailwind v4 and React components.', category: 'Engineering', date: 'Oct 12, 2024', readTime: '5 min read', slug: 'building-design-system' },
    { id: '2', title: 'The Future of Next.js Server Components', excerpt: 'Deep dive into how React Server Components are changing the way we build web applications.', category: 'React', date: 'Sep 28, 2024', readTime: '8 min read', slug: 'future-nextjs-rsc' },
    { id: '3', title: 'Why I Prefer Glassmorphism in Dark Mode UI', excerpt: 'Exploring the aesthetic and functional benefits of frosted glass effects in modern web design.', category: 'Design', date: 'Sep 15, 2024', readTime: '4 min read', slug: 'glassmorphism-dark-mode' },
];

export default function BlogPage() {
    return (
        <div className="py-24 max-w-6xl mx-auto px-6">
            <SectionHeading title="Blog" subtitle="Writing about technology, entrepreneurship, startups, and building things." />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                {MOCK_POSTS.map((post) => (
                    <Link key={post.id} href={`/blog/${post.slug}`} className="group h-full">
                        <GlassCard className="flex flex-col h-full hover:bg-white/80 transition-colors">
                            <div className="aspect-video bg-slate-100/50 rounded-xl mb-6 border border-slate-200"></div>
                            <div className="mb-4">
                                <span className="text-violet-600 text-xs font-semibold uppercase tracking-wider">{post.category}</span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-violet-600 transition-colors line-clamp-2">{post.title}</h3>
                            <p className="text-slate-500 mb-6 flex-grow line-clamp-3">{post.excerpt}</p>
                            <div className="flex items-center justify-between text-xs text-slate-400 mt-auto pt-4 border-t border-slate-200">
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5" />
                                    <span>{post.date}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span>{post.readTime}</span>
                                </div>
                            </div>
                        </GlassCard>
                    </Link>
                ))}
            </div>
        </div>
    )
}
