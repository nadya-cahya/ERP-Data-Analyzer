
import { GoogleGenAI } from "@google/genai";
import type { TableData } from '../types';

function convertToCSV(data: TableData): string {
  if (!data || data.length === 0) {
    return "";
  }
  const headers = Object.keys(data[0]);
  const csvRows = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        if (typeof value === 'string' && value.includes(',')) {
          return `"${value}"`;
        }
        return value;
      }).join(',')
    )
  ];
  return csvRows.join('\n');
}

export async function analyzeDataWithGemini(data: TableData, query: string): Promise<string> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const csvData = convertToCSV(data);
  
  if (csvData.length === 0) {
    return "The provided data is empty. Please upload a file with content.";
  }

  const prompt = `
    You are an expert data analyst for an ERP system.
    Analyze the following data which is in CSV format and answer the user's question.
    Provide a clear, concise, and helpful response based *only* on the data provided.
    If the question cannot be answered with the given data, state that clearly.
    Format your response in Markdown.

    **CSV Data:**
    \`\`\`csv
    ${csvData}
    \`\`\`

    **User's Question:**
    ${query}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    return "Sorry, I encountered an error while analyzing the data. Please check the console for more details.";
  }
}
