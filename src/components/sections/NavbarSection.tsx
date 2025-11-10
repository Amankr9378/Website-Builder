import { NavbarSectionData, Page } from '../../types';

interface NavbarSectionProps {
  data: NavbarSectionData;
  isPreview?: boolean;
  pages?: Page[];
  onPageNavigate?: (pageId: string) => void;
  currentPageId?: string;
}

export const NavbarSection = ({ 
  data, 
  isPreview = false, 
  pages = [],
  onPageNavigate,
  currentPageId 
}: NavbarSectionProps) => {
  const bgColor = data.backgroundColor || '#ffffff';
  const textColor = data.textColor || '#111827';
  const position = data.position || 'static';

  // Helper function to find page by href (matches path or name)
  const findPageByHref = (href: string): Page | undefined => {
    if (!href || !pages.length) return undefined;
    
    // Handle home page explicitly
    if (href === '/' || href === '#') {
      return pages.find(p => p.path === '/') || pages[0];
    }
    
    // Remove leading slash and query params
    const cleanHref = href.replace(/^\/+/, '').split('?')[0].split('#')[0].toLowerCase();
    
    // Try to match by path first (exact match or without leading slash)
    let page = pages.find(p => {
      const pagePath = p.path.replace(/^\/+/, '').toLowerCase();
      const fullPath = p.path.toLowerCase();
      return pagePath === cleanHref || fullPath === href.toLowerCase() || fullPath === `/${cleanHref}`;
    });
    
    // If not found by path, try to match by name (case-insensitive)
    if (!page && cleanHref) {
      page = pages.find(p => 
        p.name.toLowerCase().replace(/\s+/g, '-') === cleanHref ||
        p.name.toLowerCase() === cleanHref ||
        p.name.toLowerCase().replace(/\s+/g, '') === cleanHref.replace(/-/g, '')
      );
    }
    
    return page;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: { label: string; href: string }) => {
    // In preview mode, try to navigate internally
    if (isPreview && onPageNavigate && pages.length > 0) {
      const page = findPageByHref(link.href);
      
      if (page) {
        e.preventDefault();
        onPageNavigate(page.id);
        window.scrollTo(0, 0);
        return;
      }
    }
    
    // For external links or when not in preview, let default behavior happen
    // If href starts with #, it's an anchor link, allow it
    if (link.href.startsWith('#')) {
      return;
    }
    
    // If href starts with http:// or https://, it's external, allow it
    if (link.href.startsWith('http://') || link.href.startsWith('https://')) {
      return;
    }
    
    // For relative paths in preview mode that don't match pages, prevent default
    if (isPreview) {
      e.preventDefault();
    }
  };

  return (
    <nav
      className={`w-full ${position === 'sticky' ? 'sticky top-0 z-50' : position === 'fixed' ? 'fixed top-0 left-0 right-0 z-50' : ''} shadow-md`}
      style={{
        backgroundColor: bgColor,
        color: textColor
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => {
              if (isPreview && onPageNavigate && pages.length > 0) {
                // Navigate to first page (home page)
                const homePage = pages.find(p => p.path === '/') || pages[0];
                if (homePage) {
                  onPageNavigate(homePage.id);
                  window.scrollTo(0, 0);
                }
              }
            }}
          >
            {data.logo ? (
              <img src={data.logo} alt="Logo" className="h-8 w-auto" />
            ) : (
              <span className="text-xl font-bold">{data.logoText || 'Logo'}</span>
            )}
          </div>
          <div className="flex items-center gap-6">
            {data.links.map((link, index) => {
              const page = isPreview ? findPageByHref(link.href) : undefined;
              const isActive = isPreview && page && currentPageId === page.id;
              
              return (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`hover:opacity-70 transition-opacity font-medium ${isActive ? 'underline' : ''}`}
                  style={{ color: textColor }}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

