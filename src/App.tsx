import { useMemo, useState } from 'react';
import { ComparisonView } from './components/ComparisonView';
import { FinderView } from './components/FinderView';
import { Footer } from './components/Footer';
import { GovernanceView } from './components/GovernanceView';
import { HomeView } from './components/HomeView';
import { LabView } from './components/LabView';
import { LibraryView } from './components/LibraryView';
import { Navbar } from './components/Navbar';
import { QuizView } from './components/QuizView';
import { VERSION_METADATA } from './data/version';
import { evaluateFreshness } from './logic/freshnessEngine';
import type { AppSection } from './types/domain';

export function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null);

  const freshness = useMemo(() => evaluateFreshness(VERSION_METADATA), []);

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLab = (labId: string) => {
    setSelectedLabId(labId);
    handleNavigate('labs');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6F8] text-[#172B45]">
      <a href="#main-content" className="skip-link">
        Direkt zum Hauptinhalt springen
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        freshness={freshness}
      />

      <main id="main-content" className="flex-1">
        {activeSection === 'home' && <HomeView onNavigate={handleNavigate} />}
        {activeSection === 'finder' && <FinderView onNavigate={handleNavigate} />}
        {activeSection === 'compare' && <ComparisonView />}
        {activeSection === 'library' && <LibraryView />}
        {activeSection === 'labs' && <LabView initialLabId={selectedLabId} />}
        {activeSection === 'quiz' && <QuizView onOpenLab={handleOpenLab} />}
        {activeSection === 'governance' && (
          <GovernanceView freshness={freshness} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
