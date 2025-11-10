import { Plus, Trash2, FileText } from 'lucide-react';
import { useProjectStore } from '../../store/projectStore';

export const PageManager = () => {
  const { pages, activePageId, addPage, deletePage, renamePage, setActivePage, updatePagePath } = useProjectStore();

  const currentActivePageId = activePageId || pages[0]?.id;

  const handlePageNameChange = (pageId: string, newName: string) => {
    renamePage(pageId, newName);
    // Auto-update path based on name
    const sanitizedPath = `/${newName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`;
    updatePagePath(pageId, sanitizedPath || '/');
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 shadow-sm">
      <div className="flex items-center gap-2 overflow-x-auto">
        <span className="text-sm font-medium text-gray-500 mr-2 flex items-center gap-1">
          <FileText size={16} />
          Pages:
        </span>
        {pages.map((page) => (
          <div
            key={page.id}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all ${
              currentActivePageId === page.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
            }`}
            onClick={() => setActivePage(page.id)}
          >
            <input
              type="text"
              value={page.name}
              onChange={(e) => handlePageNameChange(page.id, e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className={`bg-transparent border-none outline-none font-medium min-w-[60px] max-w-[150px] ${
                currentActivePageId === page.id ? 'text-white placeholder-white/70' : 'text-gray-700'
              }`}
              placeholder="Page name"
            />
            {pages.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm(`Are you sure you want to delete "${page.name}"?`)) {
                    deletePage(page.id);
                  }
                }}
                className={`p-1 rounded transition-colors ${
                  currentActivePageId === page.id
                    ? 'hover:bg-white/20 text-white'
                    : 'hover:bg-red-100 text-red-600'
                }`}
                aria-label={`Delete ${page.name}`}
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}
        <button
          onClick={addPage}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors shadow-sm hover:shadow-md font-medium"
          aria-label="Add new page"
        >
          <Plus size={16} />
          <span className="text-sm">Add Page</span>
        </button>
      </div>
    </div>
  );
};
