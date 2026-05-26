'use client';

import { useState } from 'react';

export default function AnalyzePage() {
  const [cvText, setCvText] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cvText,
          job: { title: jobTitle, description: jobDesc }
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">تحليل السيرة الذاتية</h1>
      
      <textarea
        className="w-full border rounded p-2 h-40"
        placeholder="الصق هنا نص السيرة الذاتية..."
        value={cvText}
        onChange={(e) => setCvText(e.target.value)}
      />
      
      <input
        className="w-full border rounded p-2"
        placeholder="عنوان الوظيفة"
        value={jobTitle}
        onChange={(e) => setJobTitle(e.target.value)}
      />
      
      <textarea
        className="w-full border rounded p-2 h-24"
        placeholder="وصف الوظيفة"
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
      />
      
      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        {loading ? 'جاري التحليل...' : 'حلل'}
      </button>

      {result && (
        <div className="bg-gray-100 p-4 rounded">
          <h2 className="font-bold">نتيجة المطابقة:</h2>
          <pre className="whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
