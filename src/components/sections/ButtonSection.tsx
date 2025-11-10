import { ButtonSectionData } from '../../types';

interface ButtonSectionProps {
  data: ButtonSectionData;
  isPreview?: boolean;
}

export const ButtonSection = ({ data, isPreview = false }: ButtonSectionProps) => {
  const buttonColor = data.buttonColor || '#2563eb';
  const textColor = data.textColor || '#ffffff';
  const alignment = data.styling?.alignment || 'left';

  return (
    <div 
      className={`w-full ${isPreview ? 'py-8' : 'py-4'}`}
      style={{
        textAlign: alignment,
        backgroundColor: data.styling?.backgroundColor,
        padding: data.styling?.padding,
        margin: data.styling?.margin
      }}
    >
      <a
        href={data.href}
        className="inline-block px-8 py-3 font-semibold rounded-lg transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        style={{
          backgroundColor: buttonColor,
          color: textColor
        }}
      >
        {data.label}
      </a>
    </div>
  );
};
