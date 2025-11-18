
import React, { useCallback, useState } from 'react';
import type { TableData } from '../types';
import { UploadIcon } from './Icons';

interface FileUploadProps {
  onFileProcessed: (data: TableData, fileName: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  isLoading: boolean;
}

// This declares the XLSX variable from the script tag in index.html for TypeScript
declare var XLSX: any;

const FileUpload: React.FC<FileUploadProps> = ({ onFileProcessed, setLoading, setError, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);

  const processFile = useCallback((file: File) => {
    if (!file) {
      setError('No file selected.');
      return;
    }
    
    const validTypes = [
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/csv',
    ];

    if (!validTypes.includes(file.type) && !file.name.endsWith('.csv') && !file.name.endsWith('.xls') && !file.name.endsWith('.xlsx')) {
      setError('Invalid file type. Please upload a CSV, XLS, or XLSX file.');
      return;
    }

    setLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(worksheet);
        
        if (json.length === 0) {
          setError('The uploaded file is empty or could not be parsed correctly.');
          setLoading(false);
          return;
        }

        onFileProcessed(json as TableData, file.name);
      } catch (err) {
        console.error("File processing error:", err);
        setError('There was an error processing the file. Please ensure it is a valid spreadsheet.');
      } finally {
        setLoading(false);
      }
    };
    reader.onerror = () => {
      setError('Failed to read the file.');
      setLoading(false);
    };
    reader.readAsArrayBuffer(file);
  }, [onFileProcessed, setLoading, setError]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 text-center">
      <h2 className="text-2xl font-semibold mb-2 text-gray-800">Upload Your Data</h2>
      <p className="text-gray-500 mb-6">Drag & drop or click to upload an Excel or CSV file.</p>
      
      <label
        htmlFor="file-upload"
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`relative block w-full rounded-lg border-2 border-dashed border-gray-300 p-12 text-center hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer transition-colors ${isDragging ? 'border-blue-500 bg-blue-50' : ''}`}
      >
        <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
        <span className="mt-2 block text-sm font-medium text-gray-900">
          {isDragging ? 'Drop the file here' : 'Choose a file or drag it here'}
        </span>
        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" disabled={isLoading} />
      </label>

      {isLoading && (
        <div className="mt-4 flex items-center justify-center space-x-2 text-gray-600">
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>Processing your file...</span>
        </div>
      )}

      <p className="mt-4 text-xs text-gray-500">Supported formats: XLSX, XLS, CSV</p>
    </div>
  );
};

export default FileUpload;
