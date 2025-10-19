import React from 'react';
import type { GeneratedImage } from '../types';
import { base64ToBlob } from '../utils/imageUtils';

interface ImageDisplayProps {
  image: GeneratedImage | null;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ image }) => {
  const handleDownload = (base64: string, prompt: string) => {
    if (!base64) return;

    try {
      const blob = base64ToBlob(base64);

      // Sanitize the prompt for the filename
      const sanitizedPrompt = prompt
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .slice(0, 50);
      const fileName = `${sanitizedPrompt || 'ai-generated-image'}.jpeg`;

      // Create a link to download the blob
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href); // Clean up the object URL
    } catch (error) {
      console.error("Failed to download image:", error);
      alert("Could not download the image. Please try again.");
    }
  };
  
  return (
    <div className="w-full bg-slate-800 rounded-lg p-4 border-2 border-slate-700 aspect-square flex items-center justify-center">
      {image ? (
        <div className="w-full h-full relative group animate-fade-in">
          <img
            src={`data:image/jpeg;base64,${image.base64}`}
            alt={image.prompt}
            className="object-contain w-full h-full rounded-md"
          />
          <button
            onClick={() => handleDownload(image.base64, image.prompt)}
            aria-label="Download image"
            title="Download image"
            className="absolute top-3 right-3 p-2 bg-slate-800/70 backdrop-blur-sm rounded-full text-white hover:bg-indigo-600 transition-all duration-300 opacity-0 group-hover:opacity-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 rounded-md pointer-events-none">
            <p className="text-white text-sm">{image.prompt}</p>
          </div>
        </div>
      ) : (
        <div className="text-center text-slate-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          <p className="font-semibold">Your generated image will appear here.</p>
          <p className="text-sm">Let your creativity flow!</p>
        </div>
      )}
    </div>
  );
};

export default ImageDisplay;