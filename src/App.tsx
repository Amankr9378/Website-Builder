import { useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { ProjectManager } from './components/project/ProjectManager';
import { useProjectStore } from './store/projectStore';
import { useAutosave } from './hooks/useAutosave';

function App() {
  const getAllProjects = useProjectStore((state) => state.getAllProjects);
  const initialized = useRef(false);

  useEffect(() => {
    // Only initialize once on mount - refresh projects list from storage
    if (!initialized.current) {
      initialized.current = true;
      // Initialize projects list (this just refreshes the list, doesn't create projects)
      getAllProjects();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty deps - only run once on mount

  useAutosave();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/projects" replace />} />
        <Route path="/projects" element={<ProjectManager />} />
        <Route path="/builder" element={<BuilderPage />} />
        <Route path="/preview" element={<PreviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
