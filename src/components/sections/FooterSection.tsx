import { FooterSectionData } from '../../types';

interface FooterSectionProps {
  data: FooterSectionData;
  isPreview?: boolean;
}

export const FooterSection = ({ data, isPreview = false }: FooterSectionProps) => {
  const bgColor = data.backgroundColor || '#1f2937';
  const textColor = data.textColor || '#ffffff';

  return (
    <footer
      className="w-full mt-auto"
      style={{
        backgroundColor: bgColor,
        color: textColor
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-12">
        {data.columns && data.columns.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {data.columns.map((column, index) => (
              <div key={index}>
                <h3 className="font-semibold text-lg mb-4">{column.title}</h3>
                <ul className="space-y-2">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="hover:opacity-70 transition-opacity"
                        style={{ color: textColor }}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : data.links && data.links.length > 0 ? (
          <div className="flex flex-wrap gap-6 mb-8">
            {data.links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="hover:opacity-70 transition-opacity"
                style={{ color: textColor }}
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
        <div className="border-t pt-8" style={{ borderColor: `${textColor}20` }}>
          <p className="text-center text-sm opacity-80">{data.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

