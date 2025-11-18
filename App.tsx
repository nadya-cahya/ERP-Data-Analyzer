
import React, { useState, useCallback } from 'react';
import type { TableData } from './types';
import FileUpload from './components/FileUpload';
import DataTable from './components/DataTable';
import GeminiPanel from './components/GeminiPanel';
import { ErpIcon, UploadIcon } from './components/Icons';

// This declares the XLSX variable from the script tag in index.html for TypeScript
declare var XLSX: any;

const App: React.FC = () => {
  const [tableData, setTableData] = useState<TableData | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileProcessed = useCallback((data: TableData, name: string) => {
    setTableData(data);
    setFileName(name);
    setError(null);
  }, []);

  const handleReset = () => {
    setTableData(null);
    setFileName('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <ErpIcon className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">
                Intelligent ERP Data Analyzer
              </h1>
            </div>
            {tableData && (
              <button
                onClick={handleReset}
                className="flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <UploadIcon className="h-5 w-5 mr-2" />
                Upload New File
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {error && (
          <div className="mb-4 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {!tableData ? (
          <div className="max-w-4xl mx-auto mt-10">
            <FileUpload
              onFileProcessed={handleFileProcessed}
              setLoading={setIsLoading}
              setError={setError}
              isLoading={isLoading}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <DataTable data={tableData} fileName={fileName} />
            </div>
            <div className="lg:col-span-2">
              <GeminiPanel data={tableData} />
            </div>
          </div>
        )}
      </main>

      <footer className="text-center py-4 text-sm text-gray-500">
        <p>Built by a world-class senior frontend React engineer.</p>
      </footer>
    </div>
  );
};

export default App;
