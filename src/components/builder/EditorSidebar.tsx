import { X, Settings, Plus, Trash2 } from 'lucide-react';
import { useProjectStore } from '../../store/projectStore';
import { 
  TextSectionData, 
  ImageSectionData, 
  ButtonSectionData,
  NavbarSectionData,
  FooterSectionData,
  CardSectionData,
  HeadingSectionData,
  ParagraphSectionData
} from '../../types';
import { ColorPicker } from './ColorPicker';

export const EditorSidebar = () => {
  const { pages, activePageId, selectedSectionId, setSelectedSection, updateSection, currentProjectId } = useProjectStore();

  const activePage = pages.find((p) => p.id === (activePageId || pages[0]?.id));
  const selectedSection = activePage?.sections.find((s) => s.id === selectedSectionId);

  if (!selectedSection) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 flex items-center justify-center">
        <div className="text-center p-8">
          <Settings size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 font-medium">Select a section to edit</p>
          <p className="text-sm text-gray-400 mt-2">Click on any section in the canvas to edit its properties</p>
        </div>
      </div>
    );
  }

  const handleChange = (field: string, value: any) => {
    updateSection(selectedSection.id, { [field]: value } as any);
  };

  const handleNestedChange = (field: string, nestedField: string, value: any, index?: number) => {
    const currentData = selectedSection.data as any;
    if (index !== undefined && Array.isArray(currentData[field])) {
      const updated = [...currentData[field]];
      updated[index] = { ...updated[index], [nestedField]: value };
      updateSection(selectedSection.id, { [field]: updated } as any);
    } else {
      updateSection(selectedSection.id, { 
        [field]: { ...(currentData[field] || {}), [nestedField]: value }
      } as any);
    }
  };

  const handleArrayAdd = (field: string, defaultValue: any) => {
    const currentData = selectedSection.data as any;
    const currentArray = currentData[field] || [];
    updateSection(selectedSection.id, { [field]: [...currentArray, defaultValue] } as any);
  };

  const handleArrayRemove = (field: string, index: number) => {
    const currentData = selectedSection.data as any;
    const currentArray = currentData[field] || [];
    updateSection(selectedSection.id, { [field]: currentArray.filter((_: any, i: number) => i !== index) } as any);
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col shadow-lg">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-2">
          <Settings size={20} className="text-gray-600" />
          <h3 className="font-semibold text-lg text-gray-900">Edit Section</h3>
        </div>
        <button
          onClick={() => setSelectedSection(null)}
          className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors text-gray-600 hover:text-gray-900"
          aria-label="Close editor"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="pb-2 border-b border-gray-100">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            {selectedSection.type} Section
          </span>
        </div>

        {/* Text Section */}
        {selectedSection.type === 'text' && (
          <>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Heading</label>
              <input
                type="text"
                value={(selectedSection.data as TextSectionData).heading}
                onChange={(e) => handleChange('heading', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="Enter heading text"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Body Text</label>
              <textarea
                value={(selectedSection.data as TextSectionData).body}
                onChange={(e) => handleChange('body', e.target.value)}
                rows={6}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none bg-white"
                placeholder="Enter body text"
              />
            </div>
            <ColorPicker
              label="Text Color"
              value={(selectedSection.data as TextSectionData).styling?.textColor || '#111827'}
              onChange={(color) => handleNestedChange('styling', 'textColor', color)}
            />
          </>
        )}

        {/* Heading Section */}
        {selectedSection.type === 'heading' && (
          <>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Heading Text</label>
              <input
                type="text"
                value={(selectedSection.data as HeadingSectionData).text}
                onChange={(e) => handleChange('text', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Heading Level</label>
              <select
                value={(selectedSection.data as HeadingSectionData).level}
                onChange={(e) => handleChange('level', parseInt(e.target.value))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                <option value={1}>H1 - Largest</option>
                <option value={2}>H2 - Large</option>
                <option value={3}>H3 - Medium</option>
                <option value={4}>H4 - Small</option>
                <option value={5}>H5 - Smaller</option>
                <option value={6}>H6 - Smallest</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Alignment</label>
              <select
                value={(selectedSection.data as HeadingSectionData).alignment || 'left'}
                onChange={(e) => handleChange('alignment', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
            <ColorPicker
              label="Text Color"
              value={(selectedSection.data as HeadingSectionData).textColor || '#111827'}
              onChange={(color) => handleChange('textColor', color)}
            />
          </>
        )}

        {/* Paragraph Section */}
        {selectedSection.type === 'paragraph' && (
          <>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Paragraph Text</label>
              <textarea
                value={(selectedSection.data as ParagraphSectionData).text}
                onChange={(e) => handleChange('text', e.target.value)}
                rows={6}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Alignment</label>
              <select
                value={(selectedSection.data as ParagraphSectionData).alignment || 'left'}
                onChange={(e) => handleChange('alignment', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
            <ColorPicker
              label="Text Color"
              value={(selectedSection.data as ParagraphSectionData).textColor || '#374151'}
              onChange={(color) => handleChange('textColor', color)}
            />
          </>
        )}

        {/* Image Section */}
        {selectedSection.type === 'image' && (
          <>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Image URL</label>
              <input
                type="text"
                value={(selectedSection.data as ImageSectionData).src}
                onChange={(e) => handleChange('src', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Alt Text</label>
              <input
                type="text"
                value={(selectedSection.data as ImageSectionData).alt}
                onChange={(e) => handleChange('alt', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="Image description"
              />
            </div>
          </>
        )}

        {/* Button Section */}
        {selectedSection.type === 'button' && (
          <>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Button Label</label>
              <input
                type="text"
                value={(selectedSection.data as ButtonSectionData).label}
                onChange={(e) => handleChange('label', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="Button text"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Link URL</label>
              <input
                type="text"
                value={(selectedSection.data as ButtonSectionData).href}
                onChange={(e) => handleChange('href', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="https://example.com or #section"
              />
            </div>
            <ColorPicker
              label="Button Color"
              value={(selectedSection.data as ButtonSectionData).buttonColor || '#2563eb'}
              onChange={(color) => handleChange('buttonColor', color)}
            />
            <ColorPicker
              label="Text Color"
              value={(selectedSection.data as ButtonSectionData).textColor || '#ffffff'}
              onChange={(color) => handleChange('textColor', color)}
            />
          </>
        )}

        {/* Navbar Section */}
        {selectedSection.type === 'navbar' && (
          <>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Logo Text</label>
              <input
                type="text"
                value={(selectedSection.data as NavbarSectionData).logoText || ''}
                onChange={(e) => handleChange('logoText', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                placeholder="Logo"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Logo URL (optional)</label>
              <input
                type="text"
                value={(selectedSection.data as NavbarSectionData).logo || ''}
                onChange={(e) => handleChange('logo', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                placeholder="https://example.com/logo.png"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Position</label>
              <select
                value={(selectedSection.data as NavbarSectionData).position || 'static'}
                onChange={(e) => handleChange('position', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                <option value="static">Static</option>
                <option value="sticky">Sticky</option>
                <option value="fixed">Fixed</option>
              </select>
            </div>
            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-semibold text-gray-700">Navigation Links</label>
                <button
                  onClick={() => handleArrayAdd('links', { label: 'New Link', href: '#' })}
                  className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                >
                  <Plus size={16} />
                </button>
              </div>
              <p className="text-xs text-gray-500 mb-3">
                Use page paths (e.g., "/", "/about") or page names to link to project pages. External links (http://) and anchors (#) are also supported.
              </p>
              {(selectedSection.data as NavbarSectionData).links?.map((link, index) => (
                <div key={index} className="mb-3 p-3 border border-gray-200 rounded-lg">
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={link.label}
                      onChange={(e) => handleNestedChange('links', 'label', e.target.value, index)}
                      placeholder="Link Label"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                    <button
                      onClick={() => handleArrayRemove('links', index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                      title="Remove link"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={link.href}
                      onChange={(e) => handleNestedChange('links', 'href', e.target.value, index)}
                      placeholder="Page path (e.g., /about) or URL"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  {pages.length > 0 && (
                    <div className="mt-2">
                      <label className="text-xs text-gray-500 block mb-1">Or select a page:</label>
                      <select
                        onChange={(e) => {
                          if (e.target.value) {
                            handleNestedChange('links', 'href', e.target.value, index);
                          }
                        }}
                        value=""
                        className="w-full px-3 py-1.5 text-xs border border-gray-300 rounded-lg bg-white"
                      >
                        <option value="">Select a page...</option>
                        {pages.map((page) => (
                          <option key={page.id} value={page.path || `/${page.name.toLowerCase().replace(/\s+/g, '-')}`}>
                            {page.name} ({page.path})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <ColorPicker
              label="Background Color"
              value={(selectedSection.data as NavbarSectionData).backgroundColor || '#ffffff'}
              onChange={(color) => handleChange('backgroundColor', color)}
            />
            <ColorPicker
              label="Text Color"
              value={(selectedSection.data as NavbarSectionData).textColor || '#111827'}
              onChange={(color) => handleChange('textColor', color)}
            />
          </>
        )}

        {/* Footer Section */}
        {selectedSection.type === 'footer' && (
          <>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Copyright Text</label>
              <input
                type="text"
                value={(selectedSection.data as FooterSectionData).copyright}
                onChange={(e) => handleChange('copyright', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              />
            </div>
            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-semibold text-gray-700">Footer Links</label>
                <button
                  onClick={() => handleArrayAdd('links', { label: 'New Link', href: '#' })}
                  className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                >
                  <Plus size={16} />
                </button>
              </div>
              <p className="text-xs text-gray-500 mb-3">
                Use page paths or external URLs for footer links.
              </p>
              {(selectedSection.data as FooterSectionData).links?.map((link, index) => (
                <div key={index} className="mb-3 p-3 border border-gray-200 rounded-lg">
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={link.label}
                      onChange={(e) => handleNestedChange('links', 'label', e.target.value, index)}
                      placeholder="Link Label"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                    <button
                      onClick={() => handleArrayRemove('links', index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                      title="Remove link"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={link.href}
                      onChange={(e) => handleNestedChange('links', 'href', e.target.value, index)}
                      placeholder="Page path or URL"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  {pages.length > 0 && (
                    <div className="mt-2">
                      <label className="text-xs text-gray-500 block mb-1">Or select a page:</label>
                      <select
                        onChange={(e) => {
                          if (e.target.value) {
                            handleNestedChange('links', 'href', e.target.value, index);
                          }
                        }}
                        value=""
                        className="w-full px-3 py-1.5 text-xs border border-gray-300 rounded-lg bg-white"
                      >
                        <option value="">Select a page...</option>
                        {pages.map((page) => (
                          <option key={page.id} value={page.path || `/${page.name.toLowerCase().replace(/\s+/g, '-')}`}>
                            {page.name} ({page.path})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <ColorPicker
              label="Background Color"
              value={(selectedSection.data as FooterSectionData).backgroundColor || '#1f2937'}
              onChange={(color) => handleChange('backgroundColor', color)}
            />
            <ColorPicker
              label="Text Color"
              value={(selectedSection.data as FooterSectionData).textColor || '#ffffff'}
              onChange={(color) => handleChange('textColor', color)}
            />
          </>
        )}

        {/* Card Sections */}
        {(selectedSection.type === 'card-basic' || selectedSection.type === 'card-image' || selectedSection.type === 'card-feature') && (
          <>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Card Title</label>
              <input
                type="text"
                value={(selectedSection.data as CardSectionData).title}
                onChange={(e) => handleChange('title', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Description</label>
              <textarea
                value={(selectedSection.data as CardSectionData).description}
                onChange={(e) => handleChange('description', e.target.value)}
                rows={4}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none bg-white"
              />
            </div>
            {(selectedSection.type === 'card-image' || selectedSection.type === 'card-feature') && (
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Image URL</label>
                <input
                  type="text"
                  value={(selectedSection.data as CardSectionData).image || ''}
                  onChange={(e) => handleChange('image', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Button Label (optional)</label>
              <input
                type="text"
                value={(selectedSection.data as CardSectionData).buttonLabel || ''}
                onChange={(e) => handleChange('buttonLabel', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                placeholder="Leave empty to hide button"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Button URL</label>
              <input
                type="text"
                value={(selectedSection.data as CardSectionData).buttonHref || ''}
                onChange={(e) => handleChange('buttonHref', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                placeholder="#"
              />
            </div>
            <ColorPicker
              label="Card Background Color"
              value={(selectedSection.data as CardSectionData).backgroundColor || '#ffffff'}
              onChange={(color) => handleChange('backgroundColor', color)}
            />
            <ColorPicker
              label="Text Color"
              value={(selectedSection.data as CardSectionData).textColor || '#111827'}
              onChange={(color) => handleChange('textColor', color)}
            />
            <ColorPicker
              label="Button Color"
              value={(selectedSection.data as CardSectionData).buttonColor || '#2563eb'}
              onChange={(color) => handleChange('buttonColor', color)}
            />
          </>
        )}
      </div>
    </div>
  );
};
