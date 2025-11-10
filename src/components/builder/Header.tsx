import { Eye, Moon, Sun, Download, RotateCcw, FolderOpen, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useProjectStore } from '../../store/projectStore';
import { exportProject } from '../../utils/export';

export const Header = () => {
  const navigate = useNavigate();
  const { name, theme, setProjectName, setTheme, resetProject, pages, id } = useProjectStore();

  const handleExport = () => {
    exportProject({ name, theme, pages, id, updatedAt: Date.now() });
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset the project? This will clear all your work.')) {
      resetProject();
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/projects')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-gray-900"
              aria-label="Back to projects"
            >
              <Home size={20} />
            </button>
            <div className="h-6 w-px bg-gray-300" />
            <input
              type="text"
              value={name}
              onChange={(e) => setProjectName(e.target.value)}
              className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none min-w-[200px] text-gray-900 font-medium transition-all"
              placeholder="Project name"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-gray-900"
              aria-label="Toggle theme"
              title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <button
              onClick={() => navigate('/preview')}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-sm hover:shadow-md"
            >
              <Eye size={18} />
              <span>Preview</span>
            </button>

            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors shadow-sm hover:shadow-md"
            >
              <Download size={18} />
              <span>Export</span>
            </button>

            <button
              onClick={handleReset}
              className="p-2.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-red-600"
              aria-label="Reset project"
              title="Reset project"
            >
              <RotateCcw size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
