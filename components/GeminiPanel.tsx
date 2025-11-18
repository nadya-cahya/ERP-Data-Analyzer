
import React, { useState } from 'react';
import { analyzeDataWithGemini } from '../services/geminiService';
import type { TableData } from '../types';
import { SparklesIcon } from './Icons';

interface GeminiPanelProps {
  data: TableData;
}

const GeminiPanel: React.FC<GeminiPanelProps> = ({ data }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setResponse('');
    
    try {
      const result = await analyzeDataWithGemini(data, query);
      setResponse(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl border border-gray-200 p-6 sticky top-24">
      <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-4">
        <SparklesIcon className="h-6 w-6 mr-3 text-blue-600" />
        Ask AI About Your Data
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="query" className="block text-sm font-medium text-gray-700 mb-1">
            Your Question
          </label>
          <textarea
            id="query"
            rows={3}
            className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="e.g., What is the total sales amount? Which product is the most popular?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="w-full flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : 'Get Insights'}
        </button>
      </form>

      {(response || error) && (
        <div className="mt-6">
          <h4 className="text-md font-semibold text-gray-800 mb-2">AI Response:</h4>
          {error && <div className="p-3 bg-red-50 text-red-700 rounded-md text-sm">{error}</div>}
          {response && (
             <div 
                className="prose prose-sm max-w-none p-4 bg-gray-50 border border-gray-200 rounded-md text-gray-700 whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: response.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>').replace(/`([^`]+)`/g, '<code>$1</code>') }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default GeminiPanel;
