'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { useDropzone } from 'react-dropzone';
import { Line, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler } from 'chart.js';
import { FiUpload, FiCheckCircle, FiAlertCircle, FiTrendingUp, FiTarget, FiStar, FiFileText, FiCpu, FiCopy, FiCheck, FiLoader } from 'react-icons/fi';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler);

const translations = {
  ar: {
    title: "Orion CV", subtitle: "تحليل السيرة الذاتية بالذكاء الاصطناعي",
    analyzeTitle: "تحليل ذكي", dropzoneText: "اسحب وأفلت ملف PDF أو Word (docx) أو انقر",
    extracting: "جاري استخراج النص...", dropActive: "أفلت الملف هنا",
    cvPlaceholder: "أو الصق نص السيرة الذاتية هنا (50 حرفاً على الأقل)...",
    jobTitlePlaceholder: "🏢 عنوان الوظيفة", jobDescPlaceholder: "📋 وصف الوظيفة (اختياري)",
    analyzeBtn: "ابدأ التحليل", analyzing: "جاري التحليل...",
    results: "النتائج", atsScore: "درجة ATS", matchScore: "توافق المهارات",
    skillsExtracted: "المهارات المستخرجة", matchedSkills: "مهارات متطابقة", missingSkills: "مهارات مفقودة",
    recommendations: "توصيات Orion AI",
    waitingTitle: "باستخدام الذكاء الاصطناعي", waitingDesc: "ارفع أو الصق سيرتك الذاتية",
    copyBtn: "نسخ النتيجة", copied: "تم النسخ!",
    steps: { extractingSkills: "🔍 استخراج المهارات", atsAnalysis: "⚙️ تحليل ATS", jobMatching: "🧠 مطابقة الوظائف", generatingReport: "📊 إنشاء التقرير" }
  },
  en: {
    title: "Orion CV", subtitle: "AI-Powered CV Analysis",
    analyzeTitle: "Smart Analysis", dropzoneText: "Drag & drop PDF or Word (docx) or click",
    extracting: "Extracting text...", dropActive: "Drop file here",
    cvPlaceholder: "Or paste your CV text here (min 50 chars)...",
    jobTitlePlaceholder: "🏢 Job Title", jobDescPlaceholder: "📋 Job Description (optional)",
    analyzeBtn: "Start Analysis", analyzing: "Analyzing...",
    results: "Results", atsScore: "ATS Score", matchScore: "Skills Match",
    skillsExtracted: "Extracted Skills", matchedSkills: "Matched Skills", missingSkills: "Missing Skills",
    recommendations: "Orion AI Recommendations",
    waitingTitle: "Powered by AI", waitingDesc: "Upload or paste your CV",
    copyBtn: "Copy Result", copied: "Copied!",
    steps: { extractingSkills: "🔍 Extracting Skills", atsAnalysis: "⚙️ ATS Analysis", jobMatching: "🧠 Job Matching", generatingReport: "📊 Generating Report" }
  }
};

export default function AnalyzePage() {
  const [cv, setCv] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [lang, setLang] = useState('ar');
  const [activeStep, setActiveStep] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
  }, []);

  const handleFileUpload = async (file: File) => {
    setUploading(true);
    const toastId = toast.loading(t.extracting);
    try {
      const ext = file.name.split('.').pop()?.toLowerCase();
      let text = '';
      if (ext === 'pdf') {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const pageText = content.items.map((item: any) => item.str).join(' ');
          text += pageText + '\n';
        }
      } else if (ext === 'docx') {
        const mammoth = await import('mammoth');
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        text = result.value;
      } else {
        toast.error(lang === 'ar' ? 'صيغة غير مدعومة' : 'Unsupported format');
        return;
      }
      setCv(text);
      toast.success(lang === 'ar' ? 'تم استخراج النص' : 'Text extracted');
    } catch (err) {
      toast.error(lang === 'ar' ? 'فشل قراءة الملف' : 'Failed to read file');
    } finally {
      setUploading(false);
      toast.dismiss(toastId);
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles[0]) handleFileUpload(acceptedFiles[0]);
  }, [t]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] },
    maxFiles: 1,
  });

  const simulateSteps = async () => {
    const steps = ['extractingSkills', 'atsAnalysis', 'jobMatching', 'generatingReport'];
    for (const step of steps) {
      setActiveStep(step);
      await new Promise(r => setTimeout(r, 600));
    }
    setActiveStep(null);
  };

  const analyze = async () => {
    if (cv.trim().length < 50) {
      toast.error(lang === 'ar' ? 'النص يجب أن يكون 50 حرفاً على الأقل' : 'Min 50 characters');
      return;
    }
    if (!jobTitle.trim()) {
      toast.error(lang === 'ar' ? 'عنوان الوظيفة مطلوب' : 'Job title required');
      return;
    }
    setLoading(true);
    setResult(null);
    await simulateSteps();
    const loadingToast = toast.loading(lang === 'ar' ? 'جاري التحليل...' : 'Analyzing...');
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cvText: cv, job: { title: jobTitle, description: jobDesc } })
      });
      const data = await res.json();
      toast.dismiss(loadingToast);
      if (!res.ok) toast.error(data.error || (lang === 'ar' ? 'خطأ' : 'Error'));
      else { setResult(data); toast.success(lang === 'ar' ? 'تم التحليل!' : 'Done!'); }
    } catch (err: any) { toast.dismiss(loadingToast); toast.error(err.message); }
    finally { setLoading(false); }
  };

  const copyResult = () => {
    if (result) {
      navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      setCopySuccess(true);
      toast.success(t.copied);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const atsScore = result?.data?.ats?.score || 0;
  const matchScore = result?.data?.match?.score || 0;
  const matchedSkills = result?.data?.match?.matchedSkills || [];
  const missingSkills = result?.data?.match?.missingSkills || [];
  const recommendations = result?.data?.ats?.insights?.recommendations || [];
  const semanticSkills = result?.data?.semantic?.skills || [];

  const chartData = {
    labels: [lang === 'ar' ? 'المهارات' : 'Skills', lang === 'ar' ? 'التوافق' : 'Match', lang === 'ar' ? 'الخبرات' : 'Experience', lang === 'ar' ? 'التنسيق' : 'Format'],
    datasets: [{
      label: lang === 'ar' ? 'نسبة التقييم (%)' : 'Score (%)',
      data: [matchScore, atsScore, result?.data?.ats?.breakdown?.experienceMatch || 0, result?.data?.ats?.breakdown?.formattingScore || 0],
      backgroundColor: 'rgba(255,94,89,0.1)',
      borderColor: '#FF5E59',
      borderWidth: 2,
      tension: 0.4,
      pointBackgroundColor: '#FF5E59',
      fill: true,
    }]
  };

  const doughnutData = {
    labels: [lang === 'ar' ? 'متطابقة' : 'Matched', lang === 'ar' ? 'مفقودة' : 'Missing'],
    datasets: [{
      data: [matchedSkills.length, missingSkills.length],
      backgroundColor: ['#10b981', '#ef4444'],
      cutout: '60%',
    }]
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa', padding: '2rem 1rem' }}>
      <Toaster position="top-center" toastOptions={{ style: { background: '#fff', color: '#1a202c', borderRadius: '12px' } }} />
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a202c' }}>{t.title}</h1>
          <p style={{ color: '#4a5568' }}>{t.subtitle}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem' }}>
            <button onClick={() => setLang('ar')} style={{ background: lang === 'ar' ? '#2563eb' : '#fff', border: '1px solid #e2e8f0', borderRadius: '30px', padding: '5px 15px', color: lang === 'ar' ? '#fff' : '#1a202c', cursor: 'pointer' }}>العربية</button>
            <button onClick={() => setLang('en')} style={{ background: lang === 'en' ? '#2563eb' : '#fff', border: '1px solid #e2e8f0', borderRadius: '30px', padding: '5px 15px', color: lang === 'en' ? '#fff' : '#1a202c', cursor: 'pointer' }}>English</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {/* Input Card */}
          <div style={{ background: '#fff', borderRadius: '24px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <FiCpu size={30} color="#2563eb" />
              <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#1a202c' }}>{t.analyzeTitle}</h2>
            </div>
            <div {...getRootProps()} style={{ background: '#f8f9fa', border: `2px dashed ${isDragActive ? '#2563eb' : '#e2e8f0'}`, borderRadius: '16px', padding: '1rem', textAlign: 'center', cursor: 'pointer', marginBottom: '1rem' }}>
              <input {...getInputProps()} />
              <FiFileText size={40} color="#2563eb" />
              {uploading ? <p>{t.extracting}</p> : isDragActive ? <p>{t.dropActive}</p> : <p>{t.dropzoneText}</p>}
            </div>
            <textarea rows={5} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '16px', color: '#1a202c' }} placeholder={t.cvPlaceholder} value={cv} onChange={e => setCv(e.target.value)} />
            <input type="text" style={{ width: '100%', padding: '12px', marginTop: '10px', border: '1px solid #e2e8f0', borderRadius: '16px', color: '#1a202c' }} placeholder={t.jobTitlePlaceholder} value={jobTitle} onChange={e => setJobTitle(e.target.value)} />
            <textarea rows={3} style={{ width: '100%', padding: '12px', marginTop: '10px', border: '1px solid #e2e8f0', borderRadius: '16px', color: '#1a202c' }} placeholder={t.jobDescPlaceholder} value={jobDesc} onChange={e => setJobDesc(e.target.value)} />
            <button onClick={analyze} disabled={loading} style={{ width: '100%', marginTop: '20px', background: '#2563eb', border: 'none', padding: '12px', borderRadius: '40px', color: '#fff', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer' }}>
              {loading ? t.analyzing : t.analyzeBtn}
            </button>
          </div>

          {/* Results Card */}
          <div style={{ background: '#fff', borderRadius: '24px', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
            {result ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#1a202c', borderBottom: '2px solid #2563eb', display: 'inline-block' }}>{t.results}</h2>
                  <button onClick={copyResult} style={{ background: '#f1f5f9', border: 'none', borderRadius: '30px', padding: '6px 12px', color: '#2563eb', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>{copySuccess ? <FiCheck /> : <FiCopy />} {t.copyBtn}</button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ background: '#f8f9fa', borderRadius: '16px', padding: '1rem', textAlign: 'center' }}>
                    <FiTrendingUp size={30} color="#2563eb" />
                    <h3 style={{ margin: '0.5rem 0 0', fontSize: '1rem' }}>{t.atsScore}</h3>
                    <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#2563eb' }}>{atsScore}%</p>
                  </div>
                  <div style={{ background: '#f8f9fa', borderRadius: '16px', padding: '1rem', textAlign: 'center' }}>
                    <FiTarget size={30} color="#2563eb" />
                    <h3 style={{ margin: '0.5rem 0 0', fontSize: '1rem' }}>{t.matchScore}</h3>
                    <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#2563eb' }}>{matchScore}%</p>
                  </div>
                </div>
                <div style={{ marginBottom: '1rem' }}><Line data={chartData} options={{ responsive: true, plugins: { legend: { labels: { color: '#1a202c' } } }, scales: { y: { ticks: { color: '#4a5568' } }, x: { ticks: { color: '#4a5568' } } } }} /></div>
                {semanticSkills.length > 0 && <div><h3><FiStar /> {t.skillsExtracted}</h3><div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>{semanticSkills.map((s,i)=><span key={i} style={{ background: '#f1f5f9', padding: '5px 12px', borderRadius: '20px' }}>{s.name||s}</span>)}</div></div>}
                
                {/* Enhanced Skills Section with Doughnut Chart */}
                {matchedSkills.length > 0 || missingSkills.length > 0 ? (
                  <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-gray-50 dark:bg-gray-800/30 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                    <div style={{ maxWidth: '220px', margin: '0 auto' }}>
                      <Doughnut 
                        data={doughnutData} 
                        options={{
                          responsive: true,
                          plugins: {
                            legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
                          }
                        }} 
                      />
                    </div>
                    <div className="space-y-4">
                      {matchedSkills.length > 0 && (
                        <div>
                          <h3 className="font-semibold text-green-600 text-sm flex items-center gap-1">🟢 {t.matchedSkills} ({matchedSkills.length})</h3>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {matchedSkills.map(s => <span key={s} className="bg-green-50 text-green-700 px-2.5 py-0.5 rounded-full text-xs font-medium">{s}</span>)}
                          </div>
                        </div>
                      )}
                      {missingSkills.length > 0 && (
                        <div>
                          <h3 className="font-semibold text-red-500 text-sm flex items-center gap-1">🔴 {t.missingSkills} ({missingSkills.length})</h3>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {missingSkills.map(s => <span key={s} className="bg-red-50 text-red-600 px-2.5 py-0.5 rounded-full text-xs font-medium">{s}</span>)}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : null}

                {recommendations.length > 0 && <div style={{ background: '#f8f9fa', borderRadius: '16px', padding: '1rem', marginTop: '1rem' }}><h3>{t.recommendations}</h3><ul>{recommendations.map((r,i)=><li key={i}>{r}</li>)}</ul></div>}
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                {loading ? (
                  <div>{Object.keys(t.steps).map(step => <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', color: '#4a5568' }}>{activeStep === step ? <FiLoader className="spin" /> : <FiCheckCircle />}<span>{t.steps[step]}</span></div>)}</div>
                ) : ( <><FiCpu size={50} color="#2563eb" /><h3>{t.waitingTitle}</h3><p>{t.waitingDesc}</p></> )}
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`.spin { animation: spin 1s linear infinite; } @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
