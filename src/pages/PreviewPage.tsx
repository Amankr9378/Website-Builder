import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Menu } from 'lucide-react';
import { useProjectStore } from '../store/projectStore';
import { SectionRenderer } from '../components/sections/SectionRenderer';

export const PreviewPage = () => {
  const navigate = useNavigate();
  const { pages, activePageId, theme, setActivePage, currentProjectId } = useProjectStore();
  const [showNavMenu, setShowNavMenu] = useState(false);

  // Redirect to projects if no project is loaded
  if (!currentProjectId || pages.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500 mb-4">No project loaded</p>
          <button
            onClick={() => navigate('/projects')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go to Projects
          </button>
        </div>
      </div>
    );
  }

  const currentPageId = activePageId || pages[0]?.id;
  const activePage = pages.find((p) => p.id === currentPageId) || pages[0];

  if (!activePage) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500 mb-4">No page to preview</p>
          <button
            onClick={() => navigate('/builder')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Builder
          </button>
        </div>
      </div>
    );
  }

  const isDark = theme === 'dark';

  const handlePageChange = (pageId: string) => {
    setActivePage(pageId);
    setShowNavMenu(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="sticky top-0 z-50 bg-opacity-95 backdrop-blur-sm border-b shadow-sm"
           style={{
             backgroundColor: isDark ? 'rgba(17, 24, 39, 0.95)' : 'rgba(255, 255, 255, 0.95)',
             borderColor: isDark ? 'rgba(75, 85, 99, 0.3)' : 'rgba(229, 231, 235, 0.3)'
           }}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/builder')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium ${
                isDark 
                  ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <ArrowLeft size={18} />
              <span>Back to Builder</span>
            </button>

            <div className="flex items-center gap-4">
              {pages.length > 1 && (
                <div className="relative">
                  <button
                    onClick={() => setShowNavMenu(!showNavMenu)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium ${
                      isDark
                        ? 'bg-gray-800 hover:bg-gray-700 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <Menu size={18} />
                    <span>{activePage.name}</span>
                    <ChevronDown size={16} className={showNavMenu ? 'rotate-180' : ''} />
                  </button>
                  
                  {showNavMenu && (
                    <>
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setShowNavMenu(false)}
                      />
                      <div className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg border z-50"
                           style={{
                             backgroundColor: isDark ? 'rgb(31, 41, 55)' : 'white',
                             borderColor: isDark ? 'rgba(75, 85, 99, 0.3)' : 'rgba(229, 231, 235, 1)'
                           }}>
                        <div className="py-2">
                          {pages.map((page) => (
                            <button
                              key={page.id}
                              onClick={() => handlePageChange(page.id)}
                              className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                                page.id === currentPageId
                                  ? isDark
                                    ? 'bg-gray-700 text-white'
                                    : 'bg-blue-50 text-blue-700'
                                  : isDark
                                    ? 'hover:bg-gray-700 text-gray-300'
                                    : 'hover:bg-gray-50 text-gray-700'
                              }`}
                            >
                              {page.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
              {pages.length === 1 && (
                <h1 className="text-xl font-semibold">{activePage.name}</h1>
              )}
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {activePage.sections.length === 0 ? (
          <div className="text-center py-20">
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              This page has no sections yet.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {activePage.sections.map((section) => (
              <SectionRenderer 
                key={section.id} 
                section={section} 
                isPreview 
                pages={pages}
                onPageNavigate={handlePageChange}
                currentPageId={currentPageId}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
