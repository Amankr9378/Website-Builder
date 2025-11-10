import { TextSectionData } from '../../types';

interface TextSectionProps {
  data: TextSectionData;
  isPreview?: boolean;
}

export const TextSection = ({ data, isPreview = false }: TextSectionProps) => {
  const textColor = data.styling?.textColor || '#111827';
  const alignment = data.styling?.alignment || 'left';

  return (
    <div 
      className={`w-full ${isPreview ? 'py-12' : 'py-6'}`}
      style={{
        color: textColor,
        textAlign: alignment,
        backgroundColor: data.styling?.backgroundColor,
        padding: data.styling?.padding,
        margin: data.styling?.margin
      }}
    >
      {data.heading && (
        <h2 className="text-4xl font-bold mb-6" style={{ color: textColor }}>{data.heading}</h2>
      )}
      {data.body && (
        <p className="text-lg leading-relaxed" style={{ color: textColor }}>{data.body}</p>
      )}
    </div>
  );
};
