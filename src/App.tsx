import { useEffect, useMemo, useState } from 'react';
import { ClarityAnalytics } from './components/ClarityAnalytics';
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
import type { AppSection, CatalogToolId, FinderTask, ProductInfo } from './types/domain';

function AppShell() {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [selectedFinderTask, setSelectedFinderTask] =
    useState<FinderTask | null>(null);
  const [selectedLibraryModuleId, setSelectedLibraryModuleId] = useState<string | null>(
    null
  );
  const [selectedQuizQuestionIds, setSelectedQuizQuestionIds] = useState<
    string[] | null
  >(null);
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [selectedComparisonTools, setSelectedComparisonTools] = useState<
    CatalogToolId[] | null
  >(null);
  const [isToolLookupOpen, setIsToolLookupOpen] = useState(false);
  const [globalProduct, setGlobalProduct] = useState<ProductInfo | null>(null);
  const [editorialOpenRequest, setEditorialOpenRequest] = useState<{
    open: boolean;
    area: 'recipes' | 'labs' | 'tools' | 'quiz' | 'sources';
  }>({ open: false, area: 'recipes' });

  const handleOpenEditorial = (
    area: 'recipes' | 'labs' | 'tools' | 'quiz' | 'sources' = 'recipes'
  ) => {
    setEditorialOpenRequest({ open: true, area });
    setActiveSection('governance');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    if (section === 'labs') {
      setSelectedRecipeId(null);
    }
    if (section === 'finder') {
      setSelectedFinderTask(null);
    }
    if (section === 'workbench') {
      setSelectedPresetId(null);
    }
    if (section === 'quiz') {
      setSelectedQuizQuestionIds(null);
    }
    if (section === 'governance') {
      setEditorialOpenRequest({ open: false, area: 'recipes' });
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
    setSelectedRecipeId(null);
    setSelectedLabId(labId);
    handleNavigate('labs');
  };

  const handleOpenRecipe = (recipeId: string) => {
    setSelectedLabId(null);
    setSelectedRecipeId(recipeId);
    setActiveSection('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartRoleQuiz = (questionIds: string[]) => {
    setSelectedQuizQuestionIds(questionIds);
    setActiveSection('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    setActiveSection('workbench');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartFinderTask = (task: FinderTask) => {
    setSelectedFinderTask(task);
    setActiveSection('finder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

      <main id="main-content" className="min-w-0 flex-1">
        {activeSection === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onCompareTools={handleCompareTools}
            onOpenLibraryModule={handleOpenLibraryModule}
            onStartFinderTask={handleStartFinderTask}
            onOpenRecipe={handleOpenRecipe}
            onOpenLab={handleOpenLab}
            onStartRoleQuiz={handleStartRoleQuiz}
            onOpenPreset={handleOpenPreset}
          />
        )}
        {activeSection === 'finder' && (
          <FinderView
            onNavigate={handleNavigate}
            onCompareTools={handleCompareTools}
            onOpenRecipe={handleOpenRecipe}
            onOpenLibraryModule={handleOpenLibraryModule}
            initialTask={selectedFinderTask}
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
        {activeSection === 'workbench' && (
          <PromptWorkbench
            key={selectedPresetId ?? 'default'}
            initialPresetId={selectedPresetId}
          />
        )}
        {activeSection === 'labs' && (
          <LabView
            initialLabId={selectedLabId}
            initialRecipeId={selectedRecipeId}
            onOpenEditorial={handleOpenEditorial}
          />
        )}
        {activeSection === 'quiz' && (
          <QuizView
            key={selectedQuizQuestionIds?.join(',') ?? 'all'}
            onOpenLab={handleOpenLab}
            onOpenLibraryModule={handleOpenLibraryModule}
            initialQuestionIds={selectedQuizQuestionIds}
          />
        )}
        {activeSection === 'governance' && (
          <GovernanceView
            freshness={freshness}
            openEditorialInitially={editorialOpenRequest.open}
            initialEditorialArea={editorialOpenRequest.area}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenEditorial={() => handleOpenEditorial('recipes')}
      />

      <ToolLookupModal
        isOpen={isToolLookupOpen}
        onClose={() => setIsToolLookupOpen(false)}
        onSelectProduct={setGlobalProduct}
        onOpenRecipe={handleOpenRecipe}
        onOpenLab={handleOpenLab}
        onOpenLibraryModule={handleOpenLibraryModule}
        onOpenPreset={handleOpenPreset}
        onOpenRolePaths={() => {
          setActiveSection('home');
          window.setTimeout(() => {
            document
              .getElementById('role-paths')
              ?.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        }}
      />

      <ProductDetailModal
        product={globalProduct}
        onClose={() => setGlobalProduct(null)}
        onNavigate={handleNavigate}
        onCompareTools={handleCompareTools}
        onOpenLibraryModule={handleOpenLibraryModule}
        onSelectProduct={setGlobalProduct}
      />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <ClarityAnalytics />
      <AppShell />
    </LanguageProvider>
  );
}

export default App;
