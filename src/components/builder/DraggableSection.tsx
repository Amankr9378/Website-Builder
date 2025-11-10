import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';
import { Section } from '../../types';
import { SectionRenderer } from '../sections/SectionRenderer';
import { useProjectStore } from '../../store/projectStore';

interface DraggableSectionProps {
  section: Section;
}

export const DraggableSection = ({ section }: DraggableSectionProps) => {
  const { selectedSectionId, setSelectedSection, deleteSection } = useProjectStore();
  const isSelected = selectedSectionId === section.id;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative border-2 rounded-xl p-6 cursor-pointer transition-all bg-white shadow-sm hover:shadow-md ${
        isSelected
          ? 'border-blue-500 bg-blue-50/50 shadow-lg ring-2 ring-blue-200'
          : 'border-gray-200 hover:border-blue-300'
      } ${isDragging ? 'z-50' : ''}`}
      onClick={() => setSelectedSection(section.id)}
    >
      <div className="absolute left-3 top-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button
          {...attributes}
          {...listeners}
          className="p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 cursor-grab active:cursor-grabbing shadow-md transition-all"
          aria-label="Drag to reorder"
          title="Drag to reorder"
        >
          <GripVertical size={16} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (confirm('Are you sure you want to delete this section?')) {
              deleteSection(section.id);
            }
          }}
          className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 shadow-md transition-all"
          aria-label="Delete section"
          title="Delete section"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="pointer-events-none">
        <SectionRenderer section={section} />
      </div>
    </div>
  );
};
