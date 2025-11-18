
import React from 'react';
import type { TableData } from '../types';
import { TableIcon } from './Icons';

interface DataTableProps {
  data: TableData;
  fileName: string;
}

const DataTable: React.FC<DataTableProps> = ({ data, fileName }) => {
  if (!data || data.length === 0) {
    return <p>No data to display.</p>;
  }

  const headers = Object.keys(data[0]);
  const rowCount = data.length;
  const colCount = headers.length;

  return (
    <div className="bg-white shadow-lg rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <TableIcon className="h-6 w-6 mr-3 text-blue-600" />
          Data Preview
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          <span className="font-medium">{fileName}</span> - {rowCount} rows &times; {colCount} columns
        </p>
      </div>
      <div className="max-h-[600px] overflow-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-50 transition-colors">
                {headers.map((header) => (
                  <td
                    key={`${rowIndex}-${header}`}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-700"
                  >
                    {row[header]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
