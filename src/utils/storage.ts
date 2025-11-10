import { Project, ProjectMetadata } from '../types';

const STORAGE_KEY_PROJECTS = 'plb:projects:v1';
const STORAGE_KEY_CURRENT_PROJECT = 'plb:current-project:v1';

export const saveProject = (project: Project): void => {
  try {
    const projects = getAllProjects();
    const projectIndex = projects.findIndex((p) => p.id === project.id);
    
    const projectData: Project = {
      ...project,
      updatedAt: Date.now()
    };

    if (projectIndex >= 0) {
      projects[projectIndex] = {
        id: project.id,
        name: project.name,
        updatedAt: projectData.updatedAt
      };
    } else {
      projects.push({
        id: project.id,
        name: project.name,
        updatedAt: projectData.updatedAt
      });
    }

    // Save project metadata list
    localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
    
    // Save full project data
    localStorage.setItem(`plb:project:${project.id}`, JSON.stringify(projectData));
  } catch (error) {
    console.error('Failed to save project:', error);
  }
};

export const loadProject = (projectId: string): Project | null => {
  try {
    const data = localStorage.getItem(`plb:project:${projectId}`);
    if (!data) return null;
    return JSON.parse(data) as Project;
  } catch (error) {
    console.error('Failed to load project:', error);
    return null;
  }
};

export const getAllProjects = (): ProjectMetadata[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_PROJECTS);
    if (!data) return [];
    return JSON.parse(data) as ProjectMetadata[];
  } catch (error) {
    console.error('Failed to load projects:', error);
    return [];
  }
};

export const deleteProject = (projectId: string): void => {
  try {
    const projects = getAllProjects().filter((p) => p.id !== projectId);
    localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
    localStorage.removeItem(`plb:project:${projectId}`);
    
    // If deleted project was current, clear current project
    const currentProjectId = getCurrentProjectId();
    if (currentProjectId === projectId) {
      setCurrentProjectId(null);
    }
  } catch (error) {
    console.error('Failed to delete project:', error);
  }
};

export const getCurrentProjectId = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEY_CURRENT_PROJECT);
  } catch (error) {
    console.error('Failed to get current project ID:', error);
    return null;
  }
};

export const setCurrentProjectId = (projectId: string | null): void => {
  try {
    if (projectId) {
      localStorage.setItem(STORAGE_KEY_CURRENT_PROJECT, projectId);
    } else {
      localStorage.removeItem(STORAGE_KEY_CURRENT_PROJECT);
    }
  } catch (error) {
    console.error('Failed to set current project ID:', error);
  }
};

export const clearProject = (): void => {
  localStorage.removeItem(STORAGE_KEY_CURRENT_PROJECT);
};

export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};
