import CTASection from '../components/sections/CTASection';
import {
  Approach,
  Hero,
  IndustriesPreview,
  LatestInsights,
  WhatWeDo,
  WhyChoose,
} from '../components/sections/HomeSections';
import { useSeo } from '../hooks/useSeo';

export default function Home() {
  useSeo({ path: '/' });
  return (
    <>
      <Hero />
      <WhatWeDo />
      <WhyChoose />
      <Approach />
      <IndustriesPreview />
      <LatestInsights />
      <CTASection />
    </>
  );
}
