
import React from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface ImageDisplayProps {
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
  prompt: string;
}

const Placeholder: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="text-xl font-semibold">Your generated image will appear here</h3>
        <p className="mt-1 text-sm">Enter a prompt and click "Generate" to create something amazing.</p>
    </div>
);

export const ImageDisplay: React.FC<ImageDisplayProps> = ({
  generatedImage,
  isLoading,
  error,
  prompt,
}) => {

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    const safePrompt = prompt.substring(0, 30).replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.download = `visioncraft_${safePrompt || 'image'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative w-full aspect-square bg-gray-800/30 rounded-lg border-2 border-dashed border-gray-700/50 flex items-center justify-center p-4 transition-all duration-300">
      {isLoading && (
        <div className="flex flex-col items-center justify-center text-gray-400">
          <SpinnerIcon className="w-12 h-12 animate-spin" />
          <p className="mt-4 text-lg">Generating your masterpiece...</p>
        </div>
      )}
      {error && !isLoading && (
        <div className="text-center text-red-400 p-4">
          <h3 className="text-xl font-semibold">Generation Failed</h3>
          <p className="mt-2">{error}</p>
        </div>
      )}
      {!isLoading && !error && generatedImage && (
        <div className="relative w-full h-full group">
          <img
            src={generatedImage}
            alt={prompt || 'Generated AI image'}
            className="w-full h-full object-contain rounded-md"
          />
           <button 
            onClick={handleDownload}
            className="absolute bottom-4 right-4 bg-black/50 text-white p-3 rounded-full hover:bg-black/80 transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100"
            aria-label="Download image"
            title="Download image"
           >
            <DownloadIcon className="w-6 h-6" />
           </button>
        </div>
      )}
      {!isLoading && !error && !generatedImage && <Placeholder />}
    </div>
  );
};
