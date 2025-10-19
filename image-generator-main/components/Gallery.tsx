import React from 'react';
import type { GeneratedImage } from '../types';

interface GalleryProps {
  images: GeneratedImage[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  if (images.length === 0) {
    return null;
  }

  return (
    <div className="w-full mt-16">
      <h2 className="text-2xl font-bold text-white mb-6">Your Creations</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img) => (
          <div key={img.id} className="aspect-square bg-slate-800 rounded-lg overflow-hidden group relative border-2 border-transparent hover:border-indigo-500 transition-all">
            <img
              src={`data:image/jpeg;base64,${img.base64}`}
              alt={img.prompt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <p className="text-white text-xs line-clamp-2">{img.prompt}</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;