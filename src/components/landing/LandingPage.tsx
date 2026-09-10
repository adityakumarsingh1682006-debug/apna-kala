import React from 'react';
import { HeroSection } from './HeroSection';
import { HowItWorksSection } from './HowItWorksSection';
import { SkillsShowcase } from './SkillsShowcase';
import { SocialImpactSection } from './SocialImpactSection';
import { BusinessValueSection } from './BusinessValueSection';
import { RevenueModelSection } from './RevenueModelSection';
import { FoundersSection } from './FoundersSection';
import { CompetitiveDiffSection } from './CompetitiveDiffSection';

export const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <HowItWorksSection />
      <SkillsShowcase />
      <SocialImpactSection />
      <BusinessValueSection />
      <RevenueModelSection />
      <CompetitiveDiffSection />
      <FoundersSection />
    </div>
  );
};
