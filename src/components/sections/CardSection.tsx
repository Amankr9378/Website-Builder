import { CardSectionData } from '../../types';

interface CardSectionProps {
  data: CardSectionData;
  isPreview?: boolean;
}

export const CardSection = ({ data, isPreview = false }: CardSectionProps) => {
  const bgColor = data.backgroundColor || '#ffffff';
  const textColor = data.textColor || '#111827';
  const buttonColor = data.buttonColor || '#2563eb';
  const cardType = data.cardType || 'basic';

  if (cardType === 'image') {
    return (
      <div
        className="rounded-xl shadow-lg overflow-hidden border border-gray-200"
        style={{ backgroundColor: bgColor, color: textColor }}
      >
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-48 object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x200?text=Image';
          }}
        />
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2">{data.title}</h3>
          <p className="text-gray-600 mb-4">{data.description}</p>
          {data.buttonLabel && (
            <a
              href={data.buttonHref || '#'}
              className="inline-block px-4 py-2 rounded-lg text-white font-medium transition-colors"
              style={{ backgroundColor: buttonColor }}
            >
              {data.buttonLabel}
            </a>
          )}
        </div>
      </div>
    );
  }

  if (cardType === 'feature') {
    return (
      <div
        className="rounded-xl shadow-lg p-8 border border-gray-200 text-center"
        style={{ backgroundColor: bgColor, color: textColor }}
      >
        {data.image && (
          <img
            src={data.image}
            alt={data.title}
            className="w-16 h-16 mx-auto mb-4 rounded-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/64?text=Icon';
            }}
          />
        )}
        <h3 className="text-2xl font-bold mb-3">{data.title}</h3>
        <p className="text-gray-600 mb-6">{data.description}</p>
        {data.buttonLabel && (
          <a
            href={data.buttonHref || '#'}
            className="inline-block px-6 py-2 rounded-lg text-white font-medium transition-colors"
            style={{ backgroundColor: buttonColor }}
          >
            {data.buttonLabel}
          </a>
        )}
      </div>
    );
  }

  // Basic card
  return (
    <div
      className="rounded-xl shadow-lg p-6 border border-gray-200"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <h3 className="text-xl font-bold mb-2">{data.title}</h3>
      <p className="text-gray-600 mb-4">{data.description}</p>
      {data.buttonLabel && (
        <a
          href={data.buttonHref || '#'}
          className="inline-block px-4 py-2 rounded-lg text-white font-medium transition-colors"
          style={{ backgroundColor: buttonColor }}
        >
          {data.buttonLabel}
        </a>
      )}
    </div>
  );
};

