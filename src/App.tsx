import { useEffect, useMemo, useState } from 'react';
import { ComparisonView } from './components/ComparisonView';
import { FinderView } from './components/FinderView';
import { Footer } from './components/Footer';
import { GovernanceView } from './components/GovernanceView';
import { HomeView } from './components/HomeView';
import { LabView } from './components/LabView';
import { LibraryView } from './components/LibraryView';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PromptWorkbench } from './components/PromptWorkbench';
import { QuizView } from './components/QuizView';
import { ToolLookupModal } from './components/ToolLookupModal';
import { VERSION_METADATA } from './data/version';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { evaluateFreshness } from './logic/freshnessEngine';
import type { AppSection, CatalogToolId, ProductInfo } from './types/domain';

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
  const [isToolLookupOpen, setIsToolLookupOpen] = useState(false);
  const [globalProduct, setGlobalProduct] = useState<ProductInfo | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsToolLookupOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
        onOpenToolLookup={() => setIsToolLookupOpen(true)}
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
          <ComparisonView
            initialTools={selectedComparisonTools}
            onSelectProduct={setGlobalProduct}
          />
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

      <ToolLookupModal
        isOpen={isToolLookupOpen}
        onClose={() => setIsToolLookupOpen(false)}
        onSelectProduct={setGlobalProduct}
      />

      <ProductDetailModal
        product={globalProduct}
        onClose={() => setGlobalProduct(null)}
        onNavigate={handleNavigate}
        onCompareTools={handleCompareTools}
        onOpenLibraryModule={handleOpenLibraryModule}
      />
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
