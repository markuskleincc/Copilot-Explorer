import { useMemo, useState } from 'react';
import { ComparisonView } from './components/ComparisonView';
import { FinderView } from './components/FinderView';
import { Footer } from './components/Footer';
import { GovernanceView } from './components/GovernanceView';
import { HomeView } from './components/HomeView';
import { LabView } from './components/LabView';
import { LibraryView } from './components/LibraryView';
import { Navbar } from './components/Navbar';
import { PromptWorkbench } from './components/PromptWorkbench';
import { QuizView } from './components/QuizView';
import { VERSION_METADATA } from './data/version';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { evaluateFreshness } from './logic/freshnessEngine';
import type { AppSection, CatalogToolId } from './types/domain';

function AppShell() {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null);
  const [selectedLibraryModuleId, setSelectedLibraryModuleId] = useState<string | null>(
    null
  );
  const [selectedComparisonTools, setSelectedComparisonTools] = useState<
    CatalogToolId[] | null
  >(null);

  const freshness = useMemo(() => evaluateFreshness(VERSION_METADATA), []);

  const handleNavigate = (section: AppSection) => {
    if (section === 'library') {
      setSelectedLibraryModuleId(null);
    }
    if (section === 'compare') {
      setSelectedComparisonTools(null);
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompareTools = (tools: CatalogToolId[]) => {
    setSelectedComparisonTools(tools);
    setActiveSection('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLab = (labId: string) => {
    setSelectedLabId(labId);
    handleNavigate('labs');
  };

  const handleOpenLibraryModule = (moduleId: string) => {
    setSelectedLibraryModuleId(moduleId);
    setActiveSection('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6F8] text-[#172B45]">
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        freshness={freshness}
      />

      <main id="main-content" className="flex-1">
        {activeSection === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onCompareTools={handleCompareTools}
            onOpenLibraryModule={handleOpenLibraryModule}
          />
        )}
        {activeSection === 'finder' && (
          <FinderView
            onNavigate={handleNavigate}
            onCompareTools={handleCompareTools}
          />
        )}
        {activeSection === 'compare' && (
          <ComparisonView initialTools={selectedComparisonTools} />
        )}
        {activeSection === 'library' && (
          <LibraryView initialModuleId={selectedLibraryModuleId} />
        )}
        {activeSection === 'workbench' && <PromptWorkbench />}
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

export function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

export default App;
