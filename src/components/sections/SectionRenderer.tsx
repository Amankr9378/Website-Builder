import { Section, Page } from '../../types';
import { TextSection } from './TextSection';
import { ImageSection } from './ImageSection';
import { ButtonSection } from './ButtonSection';
import { NavbarSection } from './NavbarSection';
import { FooterSection } from './FooterSection';
import { CardSection } from './CardSection';
import { HeadingSection } from './HeadingSection';
import { ParagraphSection } from './ParagraphSection';

interface SectionRendererProps {
  section: Section;
  isPreview?: boolean;
  pages?: Page[];
  onPageNavigate?: (pageId: string) => void;
  currentPageId?: string;
}

export const SectionRenderer = ({ 
  section, 
  isPreview = false,
  pages = [],
  onPageNavigate,
  currentPageId
}: SectionRendererProps) => {
  switch (section.type) {
    case 'text':
      return <TextSection data={section.data as any} isPreview={isPreview} />;
    case 'image':
      return <ImageSection data={section.data as any} isPreview={isPreview} />;
    case 'button':
      return <ButtonSection data={section.data as any} isPreview={isPreview} />;
    case 'navbar':
      return (
        <NavbarSection 
          data={section.data as any} 
          isPreview={isPreview}
          pages={pages}
          onPageNavigate={onPageNavigate}
          currentPageId={currentPageId}
        />
      );
    case 'footer':
      return <FooterSection data={section.data as any} isPreview={isPreview} />;
    case 'card-basic':
    case 'card-image':
    case 'card-feature':
      return <CardSection data={section.data as any} isPreview={isPreview} />;
    case 'heading':
      return <HeadingSection data={section.data as any} isPreview={isPreview} />;
    case 'paragraph':
      return <ParagraphSection data={section.data as any} isPreview={isPreview} />;
    default:
      return null;
  }
};
