'use client'
import { useState } from 'react';

export default function Home() {
  const [userInput, setUserInput] = useState('');
  const [captions, setCaptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateCaption = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userInput }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Server Error: ${errorText}`);
      }

      const data = await res.json();


      const formattedCaptions = data.caption
        .split(/\n|\d+\.\s+/)
        .map(c => c.trim())
        .filter(c => c.length > 0);

      setCaptions(formattedCaptions);
    } catch (error) {
      console.error('Fetch error:', error);
      alert('Failed to generate caption');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: any) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <main className="p-8 max-w-3xl mx-auto font-sans">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        ✨ AI Caption Generator
      </h1>

      <textarea
        placeholder="Describe your image or idea..."
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none mb-4 resize-none"
        rows={4}
      />

      <button
        onClick={generateCaption}
        className={`w-full bg-blue-600 text-white py-3 rounded-lg font-medium shadow-md transition-transform transform hover:scale-105 hover:bg-blue-700 ${loading && 'opacity-50 cursor-not-allowed'
          }`}
        disabled={loading}
      >
        {loading ? '⏳ Generating...' : '🚀 Generate Caption'}
      </button>

      {captions.length > 0 && (
        <div className="mt-8 space-y-4">
          {captions.map((cap, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-white border border-gray-200 rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex-1 pr-4">
                <p className="text-gray-700 leading-relaxed">
                  {cap}
                </p>
              </div>
              <button
                onClick={() => copyToClipboard(cap)}
                className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 text-sm"
              >
                Copy
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
