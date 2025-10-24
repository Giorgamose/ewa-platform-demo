import { HeroSection } from '../components/landing/HeroSection';
import { HowItWorks } from '../components/landing/HowItWorks';
import { BenefitsSection } from '../components/landing/BenefitsSection';
import { StatsSection } from '../components/landing/StatsSection';

export function LandingPage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <HowItWorks />
      <BenefitsSection />
      <StatsSection />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            EWA Platform Demo - Built with React, TypeScript, and Tailwind CSS
          </p>
          <p className="text-sm text-gray-500 mt-2">
            This is a demonstration application for investment presentation purposes
          </p>
        </div>
      </footer>
    </div>
  );
}
