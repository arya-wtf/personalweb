import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import LatestPosts from '@/components/sections/LatestPosts';

export default function Home() {
  return (
    <div className="flex flex-col pb-24 space-y-12">
      <Hero />
      <About />
      <FeaturedProjects />
      <LatestPosts />
    </div>
  );
}
