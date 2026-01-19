import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/home/Hero';
import { FeaturedTreks } from '@/components/home/FeaturedTreks';
import { TrekCategories } from '@/components/home/TrekCategories';
import { SafetySection } from '@/components/home/SafetySection';
import { Testimonials } from '@/components/home/Testimonials';
import { CTASection } from '@/components/home/CTASection';

const Index = () => {
  return (
    <Layout>
      <Hero />
      <FeaturedTreks />
      <TrekCategories />
      <SafetySection />
      <Testimonials />
      <CTASection />
    </Layout>
  );
};

export default Index;
