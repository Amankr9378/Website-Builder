import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { Project, Page, Section } from '../types';

const generateCSS = (theme: 'light' | 'dark', hasMultiplePages: boolean): string => {
  const bgColor = theme === 'dark' ? '#111827' : '#ffffff';
  const textColor = theme === 'dark' ? '#ffffff' : '#111827';
  const navBg = theme === 'dark' ? 'rgba(31, 41, 55, 0.95)' : 'rgba(255, 255, 255, 0.95)';
  const navBorder = theme === 'dark' ? 'rgba(75, 85, 99, 0.3)' : 'rgba(229, 231, 235, 0.3)';
  const navLink = theme === 'dark' ? '#9ca3af' : '#4b5563';
  const navLinkHover = theme === 'dark' ? '#ffffff' : '#111827';
  const navLinkActive = theme === 'dark' ? '#60a5fa' : '#2563eb';

  return `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: ${bgColor};
  color: ${textColor};
  line-height: 1.6;
}

${hasMultiplePages ? `
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: ${navBg};
  backdrop-filter: blur(8px);
  border-bottom: 1px solid ${navBorder};
  padding: 1rem 0;
  margin-bottom: 2rem;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.nav-link {
  color: ${navLink};
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  transition: all 0.2s;
  font-weight: 500;
}

.nav-link:hover {
  color: ${navLinkHover};
  background: ${theme === 'dark' ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)'};
}

.nav-link.active {
  color: ${navLinkActive};
  background: ${theme === 'dark' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'};
}
` : ''}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.section {
  margin-bottom: 2rem;
}

.text-section h2 {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.text-section p {
  font-size: 1.125rem;
  line-height: 1.75;
}

.image-section img {
  width: 100%;
  height: auto;
  border-radius: 0.5rem;
  display: block;
}

.button-section a {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #2563eb;
  color: white;
  text-decoration: none;
  font-weight: 600;
  border-radius: 0.5rem;
  transition: background-color 0.2s;
}

.button-section a:hover {
  background-color: #1d4ed8;
}
`.trim();
};

// Helper function to map navbar link hrefs to HTML filenames
const mapNavbarLinkToPage = (
  href: string, 
  pages: Page[], 
  pageFilenameMap: Map<string, string>
): string => {
  // If it's an external link or anchor, return as-is
  if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) {
    return href;
  }
  
  // Handle home page explicitly
  if (href === '/' || href === '' || !href) {
    const homePage = pages.find(p => p.path === '/') || pages[0];
    if (homePage) {
      return pageFilenameMap.get(homePage.id) || 'index.html';
    }
    return 'index.html';
  }
  
  // Remove leading slash and clean the href
  const cleanHref = href.replace(/^\/+/, '').split('?')[0].split('#')[0].toLowerCase();
  
  // Try to find matching page by path (exact match or without leading slash)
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
  
  // If page found, return the mapped filename
  if (page) {
    return pageFilenameMap.get(page.id) || href;
  }
  
  // If not found, return the original href (might be an external relative link)
  return href;
};

const renderSection = (section: Section, pages: Page[] = [], pageFilenameMap: Map<string, string> = new Map()): string => {
  switch (section.type) {
    case 'text': {
      const data = section.data as any;
      const textColor = data.styling?.textColor || '#111827';
      return `
  <div class="section text-section" style="color: ${textColor};">
    <h2>${data.heading || ''}</h2>
    <p>${data.body || ''}</p>
  </div>`;
    }
    case 'heading': {
      const data = section.data as any;
      const level = data.level || 2;
      const textColor = data.textColor || '#111827';
      const alignment = data.alignment || 'left';
      const HeadingTag = `h${level}`;
      return `
  <div class="section heading-section" style="text-align: ${alignment}; color: ${textColor};">
    <${HeadingTag}>${data.text || ''}</${HeadingTag}>
  </div>`;
    }
    case 'paragraph': {
      const data = section.data as any;
      const textColor = data.textColor || '#374151';
      const alignment = data.alignment || 'left';
      return `
  <div class="section paragraph-section" style="text-align: ${alignment}; color: ${textColor};">
    <p>${data.text || ''}</p>
  </div>`;
    }
    case 'image': {
      const data = section.data as any;
      return `
  <div class="section image-section">
    <img src="${data.src || ''}" alt="${data.alt || 'Image'}" />
  </div>`;
    }
    case 'button': {
      const data = section.data as any;
      const buttonColor = data.buttonColor || '#2563eb';
      const textColor = data.textColor || '#ffffff';
      // Map button href to page if it's an internal link
      const buttonHref = mapNavbarLinkToPage(data.href || '#', pages, pageFilenameMap);
      return `
  <div class="section button-section">
    <a href="${buttonHref}" style="background-color: ${buttonColor}; color: ${textColor};">
      ${data.label || 'Button'}
    </a>
  </div>`;
    }
    case 'navbar': {
      const data = section.data as any;
      const bgColor = data.backgroundColor || '#ffffff';
      const textColor = data.textColor || '#111827';
      const position = data.position || 'static';
      const positionStyle = position === 'fixed' ? 'position: fixed; top: 0; left: 0; right: 0; z-index: 50;' : 
                           position === 'sticky' ? 'position: sticky; top: 0; z-index: 50;' : '';
      // Map navbar links to actual page HTML files
      const links = (data.links || []).map((link: any) => {
        const mappedHref = mapNavbarLinkToPage(link.href || '#', pages, pageFilenameMap);
        return `<a href="${mappedHref}" style="color: ${textColor}; text-decoration: none;"><span>${link.label || ''}</span></a>`;
      }).join('');
      const logo = data.logo ? `<img src="${data.logo}" alt="Logo" style="height: 2rem;" />` : 
                   `<span style="font-size: 1.25rem; font-weight: bold;">${data.logoText || 'Logo'}</span>`;
      return `
  <nav class="section navbar-section" style="background-color: ${bgColor}; ${positionStyle}">
    <div style="max-width: 1200px; margin: 0 auto; padding: 1rem 1.5rem; display: flex; justify-content: space-between; align-items: center;">
      <div>${logo}</div>
      <div style="display: flex; gap: 1.5rem;">${links}</div>
    </div>
  </nav>`;
    }
    case 'footer': {
      const data = section.data as any;
      const bgColor = data.backgroundColor || '#1f2937';
      const textColor = data.textColor || '#ffffff';
      // Map footer links to actual page HTML files
      const links = (data.links || []).map((link: any) => {
        const mappedHref = mapNavbarLinkToPage(link.href || '#', pages, pageFilenameMap);
        return `<a href="${mappedHref}" style="color: ${textColor}; text-decoration: none;"><span>${link.label || ''}</span></a>`;
      }).join('');
      return `
  <footer class="section footer-section" style="background-color: ${bgColor}; color: ${textColor}; padding: 3rem 1.5rem;">
    <div style="max-width: 1200px; margin: 0 auto;">
      ${links ? `<div style="margin-bottom: 2rem; display: flex; gap: 1.5rem; flex-wrap: wrap;">${links}</div>` : ''}
      <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 2rem; text-align: center;">
        <p style="font-size: 0.875rem; opacity: 0.8;">${data.copyright || ''}</p>
      </div>
    </div>
  </footer>`;
    }
    case 'card-basic':
    case 'card-image':
    case 'card-feature': {
      const data = section.data as any;
      const bgColor = data.backgroundColor || '#ffffff';
      const textColor = data.textColor || '#111827';
      const buttonColor = data.buttonColor || '#2563eb';
      // Map card button href to page if it's an internal link
      const cardButtonHref = data.buttonHref ? mapNavbarLinkToPage(data.buttonHref, pages, pageFilenameMap) : '#';
      const buttonHtml = data.buttonLabel ? 
        `<a href="${cardButtonHref}" style="display: inline-block; padding: 0.5rem 1rem; background-color: ${buttonColor}; color: white; text-decoration: none; border-radius: 0.5rem; margin-top: 1rem;">${data.buttonLabel}</a>` : '';
      
      if (data.cardType === 'image') {
        return `
  <div class="section card-section" style="background-color: ${bgColor}; color: ${textColor}; border-radius: 0.75rem; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border: 1px solid #e5e7eb;">
    ${data.image ? `<img src="${data.image}" alt="${data.title || ''}" style="width: 100%; height: 12rem; object-fit: cover;" />` : ''}
    <div style="padding: 1.5rem;">
      <h3 style="font-size: 1.25rem; font-weight: bold; margin-bottom: 0.5rem;">${data.title || ''}</h3>
      <p style="color: #6b7280; margin-bottom: 1rem;">${data.description || ''}</p>
      ${buttonHtml}
    </div>
  </div>`;
      }
      
      if (data.cardType === 'feature') {
        const imageHtml = data.image ? 
          `<img src="${data.image}" alt="${data.title || ''}" style="width: 4rem; height: 4rem; border-radius: 50%; object-fit: cover; margin: 0 auto 1rem;" />` : '';
        return `
  <div class="section card-section" style="background-color: ${bgColor}; color: ${textColor}; border-radius: 0.75rem; padding: 2rem; text-align: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border: 1px solid #e5e7eb;">
    ${imageHtml}
    <h3 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 0.75rem;">${data.title || ''}</h3>
    <p style="color: #6b7280; margin-bottom: 1.5rem;">${data.description || ''}</p>
    ${buttonHtml}
  </div>`;
      }
      
      return `
  <div class="section card-section" style="background-color: ${bgColor}; color: ${textColor}; border-radius: 0.75rem; padding: 1.5rem; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border: 1px solid #e5e7eb;">
    <h3 style="font-size: 1.25rem; font-weight: bold; margin-bottom: 0.5rem;">${data.title || ''}</h3>
    <p style="color: #6b7280; margin-bottom: 1rem;">${data.description || ''}</p>
    ${buttonHtml}
  </div>`;
    }
    default:
      return '';
  }
};

const generateNavigation = (pages: Page[], currentPage: Page): string => {
  if (pages.length <= 1) return '';
  
  const navLinks = pages.map(p => {
    const isActive = p.id === currentPage.id;
    const filename = p.id === pages[0].id ? 'index.html' : `${p.path.slice(1).replace(/[^a-z0-9-]/g, '') || `page-${pages.indexOf(p)}`}.html`;
    return `    <a href="${filename}" class="nav-link ${isActive ? 'active' : ''}">${p.name}</a>`;
  }).join('\n');
  
  return `
  <nav class="navbar">
    <div class="nav-container">
${navLinks}
    </div>
  </nav>`;
};

const generateHTML = (page: Page, pages: Page[], theme: 'light' | 'dark', pageFilenameMap: Map<string, string>): string => {
  const sectionsHTML = page.sections.map(section => renderSection(section, pages, pageFilenameMap)).join('\n');
  const navigation = generateNavigation(pages, page);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${page.name}</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
${navigation}
  <div class="container">
${sectionsHTML}
  </div>
</body>
</html>`;
};

export const exportProject = async (project: Project) => {
  const zip = new JSZip();

  const hasMultiplePages = project.pages.length > 1;
  const css = generateCSS(project.theme, hasMultiplePages);
  zip.file('styles.css', css);

  // Create a map of page IDs to HTML filenames
  const pageFilenameMap = new Map<string, string>();
  project.pages.forEach((page, index) => {
    const sanitizedPath = page.path.slice(1).replace(/[^a-z0-9-]/g, '');
    const filename = index === 0 ? 'index.html' : `${sanitizedPath || `page-${index}`}.html`;
    pageFilenameMap.set(page.id, filename);
  });

  // Generate HTML for each page with proper link mapping
  project.pages.forEach((page, index) => {
    const html = generateHTML(page, project.pages, project.theme, pageFilenameMap);
    const sanitizedPath = page.path.slice(1).replace(/[^a-z0-9-]/g, '');
    const filename = index === 0 ? 'index.html' : `${sanitizedPath || `page-${index}`}.html`;
    zip.file(filename, html);
  });

  const projectJSON = JSON.stringify(project, null, 2);
  zip.file('project.json', projectJSON);

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, `${project.name.toLowerCase().replace(/\s+/g, '-')}.zip`);
};
