import React, { useState } from 'react';
import { generateImage } from './services/geminiService';
import type { AspectRatio, GeneratedImage } from './types';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import ImageDisplay from './components/ImageDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import Gallery from './components/Gallery';
import Toast from './components/Toast';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);

  const handleGenerateImage = async (prompt: string, aspectRatio: AspectRatio) => {
    setIsLoading(true);
    try {
      const base64Image = await generateImage(prompt, aspectRatio);
      
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        base64: base64Image,
        prompt,
        aspectRatio,
      };

      setGeneratedImages(prev => [newImage, ...prev]);
      setToast({ message: "Image successfully generated!", type: 'success' });

    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setToast({ message: `Error: ${errorMessage}`, type: 'error'});
    } finally {
      setIsLoading(false);
    }
  };

  const latestImage = generatedImages.length > 0 ? generatedImages[0] : null;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">AI Image Generator</h1>
            <p className="mt-4 text-lg text-slate-400">
              Turn your imagination into stunning visuals. Describe anything you can think of.
            </p>
          </div>
          
          <>
            <div className="w-full bg-slate-800/50 p-6 rounded-2xl shadow-2xl border border-slate-700/50">
              <PromptForm onSubmit={handleGenerateImage} isLoading={isLoading} />
            </div>
            
            <div className="w-full max-w-lg">
              {isLoading ? <LoadingSpinner /> : <ImageDisplay image={latestImage} />}
            </div>
          </>
          
          <Gallery images={generatedImages} />
        </div>
      </main>
    </div>
  );
};

export default App;