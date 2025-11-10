import { HeadingSectionData } from '../../types';

interface HeadingSectionProps {
  data: HeadingSectionData;
  isPreview?: boolean;
}

export const HeadingSection = ({ data, isPreview = false }: HeadingSectionProps) => {
  const textColor = data.textColor || '#111827';
  const alignment = data.alignment || 'left';
  const level = data.level || 1;

  const HeadingTag = `h${level}` as keyof JSX.IntrinsicElements;
  const sizeClasses = {
    1: 'text-5xl',
    2: 'text-4xl',
    3: 'text-3xl',
    4: 'text-2xl',
    5: 'text-xl',
    6: 'text-lg'
  };

  return (
    <div className={`w-full ${isPreview ? 'py-8' : 'py-4'}`} style={data.styling}>
      <HeadingTag
        className={`font-bold ${sizeClasses[level]} ${alignment === 'center' ? 'text-center' : alignment === 'right' ? 'text-right' : ''}`}
        style={{ color: textColor }}
      >
        {data.text}
      </HeadingTag>
    </div>
  );
};

