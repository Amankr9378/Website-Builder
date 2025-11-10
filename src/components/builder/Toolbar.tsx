import { Type, Image, MousePointerClick, Navigation, Minus, Square, Heading, AlignLeft, Layout } from 'lucide-react';
import { useProjectStore } from '../../store/projectStore';

export const Toolbar = () => {
  const { addSection } = useProjectStore();

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 shadow-sm">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm font-medium text-gray-500 mr-2">Add Section:</span>
        
        {/* Layout Components */}
        <button
          onClick={() => addSection('navbar')}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 rounded-lg transition-all shadow-sm hover:shadow-md text-sm font-medium"
          aria-label="Add navbar"
          title="Navbar"
        >
          <Navigation size={16} />
          <span>Navbar</span>
        </button>
        <button
          onClick={() => addSection('footer')}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 rounded-lg transition-all shadow-sm hover:shadow-md text-sm font-medium"
          aria-label="Add footer"
          title="Footer"
        >
          <Minus size={16} />
          <span>Footer</span>
        </button>

        <div className="h-6 w-px bg-gray-300 mx-1" />

        {/* Text Components */}
        <button
          onClick={() => addSection('heading')}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 rounded-lg transition-all shadow-sm hover:shadow-md text-sm font-medium"
          aria-label="Add heading"
          title="Heading"
        >
          <Heading size={16} />
          <span>Heading</span>
        </button>
        <button
          onClick={() => addSection('paragraph')}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 rounded-lg transition-all shadow-sm hover:shadow-md text-sm font-medium"
          aria-label="Add paragraph"
          title="Paragraph"
        >
          <AlignLeft size={16} />
          <span>Paragraph</span>
        </button>
        <button
          onClick={() => addSection('text')}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 rounded-lg transition-all shadow-sm hover:shadow-md text-sm font-medium"
          aria-label="Add text section"
          title="Text (Heading + Body)"
        >
          <Type size={16} />
          <span>Text</span>
        </button>

        <div className="h-6 w-px bg-gray-300 mx-1" />

        {/* Media Components */}
        <button
          onClick={() => addSection('image')}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 rounded-lg transition-all shadow-sm hover:shadow-md text-sm font-medium"
          aria-label="Add image section"
          title="Image"
        >
          <Image size={16} />
          <span>Image</span>
        </button>
        <button
          onClick={() => addSection('button')}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 rounded-lg transition-all shadow-sm hover:shadow-md text-sm font-medium"
          aria-label="Add button section"
          title="Button"
        >
          <MousePointerClick size={16} />
          <span>Button</span>
        </button>

        <div className="h-6 w-px bg-gray-300 mx-1" />

        {/* Card Components */}
        <button
          onClick={() => addSection('card-basic')}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 rounded-lg transition-all shadow-sm hover:shadow-md text-sm font-medium"
          aria-label="Add basic card"
          title="Basic Card"
        >
          <Square size={16} />
          <span>Card Basic</span>
        </button>
        <button
          onClick={() => addSection('card-image')}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 rounded-lg transition-all shadow-sm hover:shadow-md text-sm font-medium"
          aria-label="Add image card"
          title="Image Card"
        >
          <Layout size={16} />
          <span>Card Image</span>
        </button>
        <button
          onClick={() => addSection('card-feature')}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 rounded-lg transition-all shadow-sm hover:shadow-md text-sm font-medium"
          aria-label="Add feature card"
          title="Feature Card"
        >
          <Square size={16} />
          <span>Card Feature</span>
        </button>
      </div>
    </div>
  );
};
