import { ClosingAndFooter } from './components/ClosingAndFooter';
import { EngineeringTrust } from './components/EngineeringTrust';
import { FaqAccordion } from './components/FaqAccordion';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PreSimulation } from './components/PreSimulation';
import { ProcessSteps } from './components/ProcessSteps';
import { ProjectsGallery } from './components/ProjectsGallery';
import { SeoHead } from './components/SeoHead';
import { Solutions } from './components/Solutions';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-limestone text-ink">
      <SeoHead />
      <Header />

      <main id="topo" className="flex-1">
        <Hero />
        <PreSimulation />
        <Solutions />
        <EngineeringTrust />
        <ProcessSteps />
        <ProjectsGallery />
        <FaqAccordion />
      </main>

      <ClosingAndFooter />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
