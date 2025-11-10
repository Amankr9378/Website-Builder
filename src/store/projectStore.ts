import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { Project, ProjectStore, SectionType, Section, SectionData, ProjectMetadata } from '../types';
import { getAllProjects, loadProject, saveProject, deleteProject as deleteProjectStorage, getCurrentProjectId, setCurrentProjectId } from '../utils/storage';

const createDefaultProject = (name: string = 'My Site'): Project => ({
  id: uuidv4(),
  name,
  theme: 'light',
  pages: [
    {
      id: uuidv4(),
      name: 'Home',
      path: '/',
      sections: [
        {
          id: uuidv4(),
          type: 'text',
          data: { heading: 'Welcome', body: 'Hello world!' }
        },
        {
          id: uuidv4(),
          type: 'image',
          data: { src: 'https://picsum.photos/800/300', alt: 'Hero' }
        },
        {
          id: uuidv4(),
          type: 'button',
          data: { label: 'Learn More', href: '#learn' }
        }
      ]
    }
  ],
  updatedAt: Date.now()
});

const getDefaultState = (): Omit<ProjectStore, keyof Project> => ({
  activePageId: null,
  selectedSectionId: null,
  currentProjectId: null,
  projects: [],
  setCurrentProject: () => {},
  createProject: () => {},
  deleteProject: () => {},
  getAllProjects: () => [],
  setProjectName: () => {},
  setTheme: () => {},
  addPage: () => {},
  deletePage: () => {},
  renamePage: () => {},
  updatePagePath: () => {},
  setActivePage: () => {},
  addSection: () => {},
  deleteSection: () => {},
  updateSection: () => {},
  reorderSections: () => {},
  setSelectedSection: () => {},
  loadProject: () => {},
  resetProject: () => {}
});

// Initialize store with empty state - don't create default project
const getInitialState = (): Partial<ProjectStore> => {
  const projects = getAllProjects();
  const currentProjectId = getCurrentProjectId();
  
  // If there's a current project, load it
  if (currentProjectId) {
    const project = loadProject(currentProjectId);
    if (project) {
      return {
        ...project,
        projects,
        currentProjectId,
        activePageId: project.pages[0]?.id || null,
        selectedSectionId: null
      };
    }
  }
  
  // Return empty state
  return {
    id: '',
    name: '',
    theme: 'light',
    pages: [],
    updatedAt: Date.now(),
    projects,
    currentProjectId: null,
    activePageId: null,
    selectedSectionId: null
  };
};

export const useProjectStore = create<ProjectStore>((set, get) => ({
  ...getInitialState(),
  ...getDefaultState(),

  // Project management
  getAllProjects: () => {
    const projects = getAllProjects();
    set({ projects });
    return projects;
  },

  setCurrentProject: (projectId: string) => {
    const project = loadProject(projectId);
    if (project) {
      setCurrentProjectId(projectId);
      set({
        ...project,
        currentProjectId: projectId,
        activePageId: project.pages[0]?.id || null,
        selectedSectionId: null
      });
    }
  },

  createProject: (name: string = `Project ${Date.now()}`) => {
    const newProject = createDefaultProject(name);
    saveProject(newProject);
    const projects = getAllProjects();
    setCurrentProjectId(newProject.id);
    set({
      ...newProject,
      projects,
      currentProjectId: newProject.id,
      activePageId: newProject.pages[0]?.id || null,
      selectedSectionId: null
    });
  },

  deleteProject: (projectId: string) => {
    deleteProjectStorage(projectId);
    const projects = getAllProjects();
    const currentProjectId = getCurrentProjectId();
    
    if (currentProjectId === projectId) {
      // If deleted project was current, load first available or clear state
      if (projects.length > 0) {
        const firstProject = loadProject(projects[0].id);
        if (firstProject) {
          setCurrentProjectId(firstProject.id);
          set({
            ...firstProject,
            projects,
            currentProjectId: firstProject.id,
            activePageId: firstProject.pages[0]?.id || null,
            selectedSectionId: null
          });
        }
      } else {
        // No projects left, clear the store state
        setCurrentProjectId(null);
        set({
          id: '',
          name: '',
          theme: 'light',
          pages: [],
          updatedAt: Date.now(),
          projects,
          currentProjectId: null,
          activePageId: null,
          selectedSectionId: null
        });
      }
    } else {
      set({ projects });
    }
  },

  // Project properties
  setProjectName: (name: string) => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id) {
      console.warn('Cannot set project name: No project loaded');
      return;
    }
    const updatedProject: Project = {
      ...state,
      name,
      updatedAt: Date.now()
    };
    saveProject(updatedProject);
    set({ name, updatedAt: updatedProject.updatedAt });
  },

  setTheme: (theme: 'light' | 'dark') => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id) {
      console.warn('Cannot set theme: No project loaded');
      return;
    }
    const updatedProject: Project = {
      ...state,
      theme,
      updatedAt: Date.now()
    };
    saveProject(updatedProject);
    set({ theme, updatedAt: updatedProject.updatedAt });
  },

  // Page management
  addPage: () => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id) {
      console.warn('Cannot add page: No project loaded');
      return;
    }
    const pageCount = state.pages.length;
    const newPage = {
      id: uuidv4(),
      name: `Page ${pageCount + 1}`,
      path: `/page-${pageCount + 1}`,
      sections: []
    };
    const updatedPages = [...state.pages, newPage];
    const updatedProject: Project = {
      ...state,
      pages: updatedPages,
      updatedAt: Date.now()
    };
    saveProject(updatedProject);
    set({
      pages: updatedPages,
      activePageId: newPage.id,
      updatedAt: updatedProject.updatedAt
    });
  },

  deletePage: (pageId: string) => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id) {
      console.warn('Cannot delete page: No project loaded');
      return;
    }
    if (state.pages.length <= 1) return;

    const newPages = state.pages.filter((p) => p.id !== pageId);
    const newActivePageId = state.activePageId === pageId
      ? newPages[0].id
      : state.activePageId;

    const updatedProject: Project = {
      ...state,
      pages: newPages,
      updatedAt: Date.now()
    };
    saveProject(updatedProject);
    set({
      pages: newPages,
      activePageId: newActivePageId,
      updatedAt: updatedProject.updatedAt
    });
  },

  renamePage: (pageId: string, name: string) => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id) {
      console.warn('Cannot rename page: No project loaded');
      return;
    }
    const updatedPages = state.pages.map((p) =>
      p.id === pageId ? { ...p, name } : p
    );
    const updatedProject: Project = {
      ...state,
      pages: updatedPages,
      updatedAt: Date.now()
    };
    saveProject(updatedProject);
    set({
      pages: updatedPages,
      updatedAt: updatedProject.updatedAt
    });
  },

  updatePagePath: (pageId: string, path: string) => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id) {
      console.warn('Cannot update page path: No project loaded');
      return;
    }
    const updatedPages = state.pages.map((p) =>
      p.id === pageId ? { ...p, path } : p
    );
    const updatedProject: Project = {
      ...state,
      pages: updatedPages,
      updatedAt: Date.now()
    };
    saveProject(updatedProject);
    set({
      pages: updatedPages,
      updatedAt: updatedProject.updatedAt
    });
  },

  setActivePage: (pageId: string) =>
    set({ activePageId: pageId, selectedSectionId: null }),

  // Section management
  addSection: (type: SectionType) => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id || state.pages.length === 0) {
      console.warn('Cannot add section: No project loaded');
      return;
    }
    const activePageId = state.activePageId || state.pages[0]?.id;
    if (!activePageId) return;

    let data: SectionData;
    switch (type) {
      case 'text':
        data = { heading: 'New Heading', body: 'New paragraph text.' };
        break;
      case 'image':
        data = { src: 'https://picsum.photos/800/400', alt: 'Image' };
        break;
      case 'button':
        data = { label: 'Click Me', href: '#', buttonColor: '#2563eb' };
        break;
      case 'navbar':
        data = {
          logoText: 'Logo',
          links: [
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' }
          ],
          backgroundColor: '#ffffff',
          textColor: '#111827',
          position: 'sticky'
        };
        break;
      case 'footer':
        data = {
          copyright: `© ${new Date().getFullYear()} Your Company. All rights reserved.`,
          links: [
            { label: 'Privacy Policy', href: '/privacy' },
            { label: 'Terms of Service', href: '/terms' }
          ],
          backgroundColor: '#1f2937',
          textColor: '#ffffff'
        };
        break;
      case 'card-basic':
        data = {
          title: 'Card Title',
          description: 'This is a basic card description.',
          cardType: 'basic',
          backgroundColor: '#ffffff',
          textColor: '#111827',
          buttonColor: '#2563eb',
          buttonLabel: 'Learn More',
          buttonHref: '#'
        };
        break;
      case 'card-image':
        data = {
          title: 'Card Title',
          description: 'This is an image card description.',
          image: 'https://picsum.photos/400/200',
          cardType: 'image',
          backgroundColor: '#ffffff',
          textColor: '#111827',
          buttonColor: '#2563eb',
          buttonLabel: 'Learn More',
          buttonHref: '#'
        };
        break;
      case 'card-feature':
        data = {
          title: 'Feature Title',
          description: 'This is a feature card description.',
          cardType: 'feature',
          backgroundColor: '#ffffff',
          textColor: '#111827',
          buttonColor: '#2563eb',
          buttonLabel: 'Get Started',
          buttonHref: '#'
        };
        break;
      case 'heading':
        data = {
          text: 'Heading Text',
          level: 2,
          alignment: 'left',
          textColor: '#111827'
        };
        break;
      case 'paragraph':
        data = {
          text: 'This is a paragraph of text. You can edit this content.',
          alignment: 'left',
          textColor: '#374151'
        };
        break;
      default:
        data = { heading: 'New Section', body: 'Content' };
    }

    const newSection: Section = {
      id: uuidv4(),
      type,
      data
    };

    const updatedPages = state.pages.map((p) =>
        p.id === activePageId
          ? { ...p, sections: [...p.sections, newSection] }
          : p
    );

    const updatedProject: Project = {
      ...state,
      pages: updatedPages,
      updatedAt: Date.now()
    };
    saveProject(updatedProject);
    set({
      pages: updatedPages,
      selectedSectionId: newSection.id,
      updatedAt: updatedProject.updatedAt
    });
  },

  deleteSection: (sectionId: string) => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id || state.pages.length === 0) {
      console.warn('Cannot delete section: No project loaded');
      return;
    }
    const activePageId = state.activePageId || state.pages[0]?.id;
    if (!activePageId) return;

    const updatedPages = state.pages.map((p) =>
        p.id === activePageId
          ? { ...p, sections: p.sections.filter((s) => s.id !== sectionId) }
          : p
    );

    const updatedProject: Project = {
      ...state,
      pages: updatedPages,
      updatedAt: Date.now()
    };
    saveProject(updatedProject);
    set({
      pages: updatedPages,
      selectedSectionId: state.selectedSectionId === sectionId ? null : state.selectedSectionId,
      updatedAt: updatedProject.updatedAt
    });
  },

  updateSection: (sectionId: string, data: Partial<SectionData>) => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id || state.pages.length === 0) {
      console.warn('Cannot update section: No project loaded');
      return;
    }
    const activePageId = state.activePageId || state.pages[0]?.id;
    if (!activePageId) return;

    const updatedPages = state.pages.map((p) =>
        p.id === activePageId
          ? {
              ...p,
              sections: p.sections.map((s) =>
                s.id === sectionId
                  ? { ...s, data: { ...s.data, ...data } }
                  : s
              )
            }
          : p
    );

    const updatedProject: Project = {
      ...state,
      pages: updatedPages,
      updatedAt: Date.now()
    };
    saveProject(updatedProject);
    set({
      pages: updatedPages,
      updatedAt: updatedProject.updatedAt
    });
  },

  reorderSections: (sections: Section[]) => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id || state.pages.length === 0) {
      console.warn('Cannot reorder sections: No project loaded');
      return;
    }
    const activePageId = state.activePageId || state.pages[0]?.id;
    if (!activePageId) return;

    const updatedPages = state.pages.map((p) =>
        p.id === activePageId ? { ...p, sections } : p
    );

    const updatedProject: Project = {
      ...state,
      pages: updatedPages,
      updatedAt: Date.now()
    };
    saveProject(updatedProject);
    set({
      pages: updatedPages,
      updatedAt: updatedProject.updatedAt
    });
  },

  setSelectedSection: (sectionId: string | null) =>
    set({ selectedSectionId: sectionId }),

  // Project operations
  loadProject: (project: Project) => {
    if (!project || !project.id) {
      console.warn('Cannot load project: Invalid project data');
      return;
    }
    saveProject(project);
    setCurrentProjectId(project.id);
    set({
      ...project,
      currentProjectId: project.id,
      activePageId: project.pages[0]?.id || null,
      selectedSectionId: null
    });
  },

  resetProject: () => {
    const state = get();
    // Check if there's a valid project and current project ID
    if (!state.currentProjectId || !state.id) {
      console.warn('Cannot reset project: No project loaded');
      return;
    }
    const newProject = createDefaultProject(state.name || 'My Site');
    // Keep the same project ID when resetting
    newProject.id = state.id;
    saveProject(newProject);
    set({
      ...newProject,
      currentProjectId: state.currentProjectId,
      activePageId: newProject.pages[0].id,
      selectedSectionId: null
    });
  }
}));