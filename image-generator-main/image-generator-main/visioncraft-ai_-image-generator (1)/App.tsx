
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageControls } from './components/ImageControls';
import { ImageDisplay } from './components/ImageDisplay';
import { generateImage } from './services/geminiService';
import type { AspectRatio, ImageConfig } from './types';
import { ASPECT_RATIOS } from './constants';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [config, setConfig] = useState<ImageConfig>({
    numberOfImages: 1,
    aspectRatio: '1:1',
  });
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateClick = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt to generate an image.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageBase64 = await generateImage(prompt, config);
      setGeneratedImage(`data:image/png;base64,${imageBase64}`);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, config]);
  
  const handleConfigChange = (key: keyof ImageConfig, value: AspectRatio) => {
    setConfig(prevConfig => ({...prevConfig, [key]: value}));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <ImageControls
              prompt={prompt}
              onPromptChange={setPrompt}
              config={config}
              onConfigChange={handleConfigChange}
              onGenerate={handleGenerateClick}
              isLoading={isLoading}
              aspectRatios={ASPECT_RATIOS}
            />
          </div>
          <div className="lg:col-span-8">
            <ImageDisplay
              generatedImage={generatedImage}
              isLoading={isLoading}
              error={error}
              prompt={prompt}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
