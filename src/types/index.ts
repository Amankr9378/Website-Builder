export type SectionType = 'text' | 'image' | 'button' | 'navbar' | 'footer' | 'card-basic' | 'card-image' | 'card-feature' | 'heading' | 'paragraph';

export interface StylingOptions {
  backgroundColor?: string;
  textColor?: string;
  padding?: string;
  margin?: string;
  alignment?: 'left' | 'center' | 'right';
}

export interface TextSectionData {
  heading: string;
  body: string;
  styling?: StylingOptions;
}

export interface ImageSectionData {
  src: string;
  alt: string;
  styling?: StylingOptions;
}

export interface ButtonSectionData {
  label: string;
  href: string;
  buttonColor?: string;
  textColor?: string;
  styling?: StylingOptions;
}

export interface NavbarSectionData {
  logo?: string;
  logoText?: string;
  links: Array<{ label: string; href: string }>;
  backgroundColor?: string;
  textColor?: string;
  position?: 'static' | 'sticky' | 'fixed';
}

export interface FooterSectionData {
  copyright: string;
  links?: Array<{ label: string; href: string }>;
  backgroundColor?: string;
  textColor?: string;
  columns?: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
}

export interface CardSectionData {
  title: string;
  description: string;
  image?: string;
  buttonLabel?: string;
  buttonHref?: string;
  cardType: 'basic' | 'image' | 'feature';
  backgroundColor?: string;
  textColor?: string;
  buttonColor?: string;
}

export interface HeadingSectionData {
  text: string;
  level: 1 | 2 | 3 | 4 | 5 | 6;
  alignment?: 'left' | 'center' | 'right';
  textColor?: string;
  styling?: StylingOptions;
}

export interface ParagraphSectionData {
  text: string;
  alignment?: 'left' | 'center' | 'right';
  textColor?: string;
  styling?: StylingOptions;
}

export type SectionData = 
  | TextSectionData 
  | ImageSectionData 
  | ButtonSectionData 
  | NavbarSectionData 
  | FooterSectionData 
  | CardSectionData 
  | HeadingSectionData 
  | ParagraphSectionData;

export interface Section {
  id: string;
  type: SectionType;
  data: SectionData;
}

export interface Page {
  id: string;
  name: string;
  path: string;
  sections: Section[];
}

export interface Project {
  id: string;
  name: string;
  theme: 'light' | 'dark';
  pages: Page[];
  updatedAt: number;
}

export interface ProjectMetadata {
  id: string;
  name: string;
  updatedAt: number;
}

export interface ProjectStore extends Project {
  activePageId: string | null;
  selectedSectionId: string | null;
  currentProjectId: string | null;
  projects: ProjectMetadata[];

  // Project management
  setCurrentProject: (projectId: string) => void;
  createProject: (name?: string) => void;
  deleteProject: (projectId: string) => void;
  getAllProjects: () => ProjectMetadata[];

  // Project properties
  setProjectName: (name: string) => void;
  setTheme: (theme: 'light' | 'dark') => void;

  // Page management
  addPage: () => void;
  deletePage: (pageId: string) => void;
  renamePage: (pageId: string, name: string) => void;
  updatePagePath: (pageId: string, path: string) => void;
  setActivePage: (pageId: string) => void;

  // Section management
  addSection: (type: SectionType) => void;
  deleteSection: (sectionId: string) => void;
  updateSection: (sectionId: string, data: Partial<SectionData>) => void;
  reorderSections: (sections: Section[]) => void;
  setSelectedSection: (sectionId: string | null) => void;

  // Project operations
  loadProject: (project: Project) => void;
  resetProject: () => void;
}
