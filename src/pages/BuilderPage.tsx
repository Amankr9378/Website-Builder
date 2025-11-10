import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjectStore } from '../store/projectStore';
import { Header } from '../components/builder/Header';
import { PageManager } from '../components/builder/PageManager';
import { Toolbar } from '../components/builder/Toolbar';
import { SectionList } from '../components/builder/SectionList';
import { EditorSidebar } from '../components/builder/EditorSidebar';

export const BuilderPage = () => {
  const navigate = useNavigate();
  const { pages, activePageId, currentProjectId } = useProjectStore();

  useEffect(() => {
    if (!currentProjectId) {
      navigate('/projects');
    }
  }, [currentProjectId, navigate]);

  const activePage = pages.find((p) => p.id === (activePageId || pages[0]?.id)) || pages[0];

  if (!currentProjectId) {
    return null;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header />
      <PageManager />
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 flex flex-col overflow-hidden">
          <Toolbar />
          <div className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-50 to-gray-100 p-8">
            <div className="max-w-5xl mx-auto">
              {activePage ? (
                <SectionList sections={activePage.sections} />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-500">No page selected</p>
                </div>
              )}
            </div>
          </div>
        </div>
        <EditorSidebar />
      </div>
    </div>
  );
};
