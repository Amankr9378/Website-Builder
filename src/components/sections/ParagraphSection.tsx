import { ParagraphSectionData } from '../../types';

interface ParagraphSectionProps {
  data: ParagraphSectionData;
  isPreview?: boolean;
}

export const ParagraphSection = ({ data, isPreview = false }: ParagraphSectionProps) => {
  const textColor = data.textColor || '#374151';
  const alignment = data.alignment || 'left';

  return (
    <div className={`w-full ${isPreview ? 'py-4' : 'py-2'}`} style={data.styling}>
      <p
        className={`text-lg leading-relaxed ${alignment === 'center' ? 'text-center' : alignment === 'right' ? 'text-right' : ''}`}
        style={{ color: textColor }}
      >
        {data.text}
      </p>
    </div>
  );
};

