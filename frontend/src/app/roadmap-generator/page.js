"use client";
import React, { useState } from "react";
import { Upload, FileText, ArrowLeft, Check, Sparkles, Briefcase, Calendar } from "lucide-react";
import Link from "next/link";

export default function RoadmapGenerator() {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append('text', text);
    if (file) formData.append('file', file);

    try {
      const res = await fetch('http://localhost:5001/api/ai-features/roadmap', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      setRoadmap(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto pt-8 px-6 mb-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        
        <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-amber-100 rounded-xl">
                <Briefcase className="text-amber-600" size={28} />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Job-Based Roadmap
            </h1>
        </div>
        <p className="text-slate-500 text-lg ml-16">
           Paste a Job Description (JD) or upload a PDF to get a personalized 4-week study plan.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-6">
        
        {/* INPUT SECTION */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Text Area */}
            <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Paste Job Description</label>
                <textarea
                    className="w-full h-48 bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all resize-none placeholder:text-slate-400"
                    placeholder="e.g. Hiring Backend Engineer at Google. Requirements: Python, Django, System Design..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
            </div>
            
            {/* File Upload */}
            <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Or Upload JD PDF</label>
                <div className="h-48 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center p-6 hover:bg-slate-50 hover:border-amber-400 transition-all cursor-pointer relative group">
                    <input 
                    type="file" 
                    accept=".pdf" 
                    onChange={(e) => setFile(e.target.files[0])}
                    className="absolute inset-0 opacity-0 cursor-pointer z-10" 
                    />
                    
                    {file ? (
                    <div className="flex flex-col items-center text-amber-600 animate-in fade-in zoom-in">
                        <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-3">
                            <FileText size={24} />
                        </div>
                        <span className="font-bold text-sm text-slate-700">{file.name}</span>
                        <span className="text-xs text-amber-600 mt-1">Click to change</span>
                    </div>
                    ) : (
                    <div className="flex flex-col items-center text-slate-400 group-hover:text-amber-600 transition-colors">
                        <Upload size={32} className="mb-3" />
                        <span className="font-medium text-sm">Drop PDF here or click to browse</span>
                    </div>
                    )}
                </div>
            </div>
            </div>

            <div className="mt-6">
                <button
                onClick={handleGenerate}
                disabled={loading || (!text && !file)}
                className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-all shadow-md shadow-amber-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
                >
                {loading ? (
                    <>
                        <Sparkles className="animate-spin" size={20} /> Analyzing Requirements...
                    </>
                ) : (
                    <>
                        Generate Study Plan <ArrowLeft className="rotate-180" size={20} />
                    </>
                )}
                </button>
            </div>
        </div>

        {/* ROADMAP DISPLAY */}
        {roadmap && (
          <div className="animate-slide-up space-y-8 pb-10">
            <div className="flex items-center gap-3 py-4 border-b border-slate-200">
                <div className="bg-slate-900 text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">Target Role</div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {roadmap.roleTitle}
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {roadmap.schedule.map((week, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                  {/* Decorative stripe */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-amber-500/50 group-hover:bg-amber-500 transition-colors"></div>
                  
                  <div className="flex items-center gap-2 mb-3">
                     <Calendar size={16} className="text-amber-500" />
                     <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Week {week.week}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-slate-800 mb-4 h-14 flex items-center">{week.focus}</h3>
                  
                  {/* Topics Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {week.topics.map(t => (
                      <span key={t} className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-md text-xs font-medium text-slate-600">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Checklist */}
                  <div className="space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-100">
                    {week.actionItems.map((item, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-slate-600">
                        <div className="mt-0.5 min-w-[16px] h-4 rounded-full border border-emerald-500/30 bg-emerald-50 flex items-center justify-center">
                            <Check size={10} className="text-emerald-600" />
                        </div>
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}