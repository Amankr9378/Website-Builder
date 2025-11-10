import { ImageSectionData } from '../../types';

interface ImageSectionProps {
  data: ImageSectionData;
  isPreview?: boolean;
}

export const ImageSection = ({ data, isPreview = false }: ImageSectionProps) => {
  return (
    <div className={`w-full ${isPreview ? 'py-6' : 'py-3'}`}>
      <img
        src={data.src}
        alt={data.alt || 'Image'}
        className="w-full h-auto rounded-xl object-cover shadow-lg"
        onError={(e) => {
          (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x400?text=Image+Not+Found';
        }}
      />
    </div>
  );
};
