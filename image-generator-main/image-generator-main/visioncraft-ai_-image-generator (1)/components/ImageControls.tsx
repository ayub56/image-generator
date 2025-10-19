
import React from 'react';
import type { AspectRatio, ImageConfig } from '../types';

interface ImageControlsProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  config: ImageConfig;
  onConfigChange: (key: keyof ImageConfig, value: AspectRatio) => void;
  onGenerate: () => void;
  isLoading: boolean;
  aspectRatios: AspectRatio[];
}

export const ImageControls: React.FC<ImageControlsProps> = ({
  prompt,
  onPromptChange,
  config,
  onConfigChange,
  onGenerate,
  isLoading,
  aspectRatios,
}) => {
  return (
    <div className="bg-gray-800/50 rounded-lg p-6 space-y-6 border border-gray-700/50">
      <h2 className="text-xl font-semibold text-gray-200">Craft Your Vision</h2>
      
      <div className="space-y-2">
        <label htmlFor="prompt" className="block text-sm font-medium text-gray-400">
          Prompt
        </label>
        <textarea
          id="prompt"
          name="prompt"
          rows={5}
          className="w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm p-3 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out placeholder-gray-500"
          placeholder="e.g., A majestic lion wearing a crown, cinematic lighting, hyperrealistic"
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="aspectRatio" className="block text-sm font-medium text-gray-400">
          Aspect Ratio
        </label>
        <select
          id="aspectRatio"
          name="aspectRatio"
          className="w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm p-3 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          value={config.aspectRatio}
          onChange={(e) => onConfigChange('aspectRatio', e.target.value as AspectRatio)}
          disabled={isLoading}
        >
          {aspectRatios.map((ratio) => (
            <option key={ratio} value={ratio}>
              {ratio}
            </option>
          ))}
        </select>
      </div>
      
      <button
        onClick={onGenerate}
        disabled={isLoading || !prompt.trim()}
        className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 ease-in-out"
      >
        {isLoading ? 'Generating...' : 'Generate Image'}
      </button>
    </div>
  );
};
