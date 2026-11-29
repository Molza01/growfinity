import { PAGE_META } from '@shared/seo';
import { usePageMeta } from '@/hooks/usePageMeta';
import { Hero } from '@/components/sections/Hero';
import { AboutIntro } from '@/components/sections/AboutIntro';
import { StatsBand } from '@/components/sections/StatsBand';
import { ServicesBento } from '@/components/sections/ServicesBento';
import { WhyChoose } from '@/components/sections/WhyChoose';
import { ProcessRail } from '@/components/sections/ProcessRail';
import { Industries } from '@/components/sections/Industries';
import { SuccessStory } from '@/components/sections/SuccessStory';
import { PortfolioShowcase } from '@/components/sections/PortfolioShowcase';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { FinalCTA } from '@/components/sections/FinalCTA';

export default function Home() {
  usePageMeta(PAGE_META['/']);
  return (
    <>
      <Hero />
      <AboutIntro />
      <StatsBand />
      <ServicesBento />
      <WhyChoose />
      <ProcessRail />
      <Industries />
      <SuccessStory />
      <PortfolioShowcase />
      <BlogPreview />
      <FinalCTA title="Ready to grow?" text="Stop losing customers to silence. Start converting conversations." />
    </>
  );
}
