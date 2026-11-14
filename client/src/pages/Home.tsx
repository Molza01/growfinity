import { PAGE_META } from '@shared/seo';
import { usePageMeta } from '@/hooks/usePageMeta';
import { Hero } from '@/components/sections/Hero';
import { AboutIntro } from '@/components/sections/AboutIntro';
import { ServicesBento } from '@/components/sections/ServicesBento';
import { WhyChoose } from '@/components/sections/WhyChoose';
import { ProcessRail } from '@/components/sections/ProcessRail';
import { Industries } from '@/components/sections/Industries';
import { PortfolioShowcase } from '@/components/sections/PortfolioShowcase';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { FinalCTA } from '@/components/sections/FinalCTA';

export default function Home() {
  usePageMeta(PAGE_META['/']);
  return (
    <>
      <Hero />
      <AboutIntro />
      <ServicesBento />
      <WhyChoose />
      <ProcessRail />
      <Industries />
      <PortfolioShowcase />
      <BlogPreview />
      <FinalCTA />
    </>
  );
}
