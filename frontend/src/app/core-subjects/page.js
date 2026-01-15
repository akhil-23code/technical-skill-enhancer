"use client";
import React, { useState } from "react";
import { BookOpen, CheckCircle, XCircle, ArrowLeft, Loader2, BrainCircuit } from "lucide-react";
import Link from "next/link";

const TOPICS = ["Operating Systems", "DBMS", "Computer Networks", "System Design", "OOPs"];

export default function CoreSubjects() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState({}); // { 0: 1, 1: 3 } (questionIndex: selectedOptionIndex)

  const fetchQuiz = async (topic) => {
    setLoading(true);
    setSelectedTopic(topic);
    setAnswers({});
    setQuestions([]); // Clear previous questions while loading
    
    try {
      const res = await fetch('http://localhost:5001/api/ai-features/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic })
      });
      const data = await res.json();
      setQuestions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      
      {/* Header Section */}
      <div className="max-w-4xl mx-auto pt-8 px-6 mb-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        
        <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-indigo-100 rounded-xl">
                <BookOpen className="text-indigo-600" size={28} />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Core Subjects Mastery
            </h1>
        </div>
        <p className="text-slate-500 text-lg ml-16">
            Select a domain to generate an AI-powered quiz and test your fundamentals.
        </p>
      </div>

      {/* Topic Selector */}
      <div className="max-w-4xl mx-auto px-6 mb-12">
        <div className="flex flex-wrap gap-3">
            {TOPICS.map(topic => (
            <button
                key={topic}
                onClick={() => fetchQuiz(topic)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-sm border ${
                selectedTopic === topic 
                ? "bg-indigo-600 text-white border-indigo-600 shadow-indigo-200 shadow-md transform scale-105" 
                : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
                }`}
            >
                {topic}
            </button>
            ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-3xl mx-auto px-6">
        
        {/* Empty State / Initial View */}
        {!loading && questions.length === 0 && !selectedTopic && (
             <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300">
                <BrainCircuit className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-slate-400 font-medium">Select a topic above to begin your practice session.</p>
             </div>
        )}

        {/* Loading State */}
        {loading && (
            <div className="text-center py-20">
                <Loader2 className="animate-spin text-indigo-600 mx-auto mb-4" size={32} />
                <p className="text-slate-500 animate-pulse font-medium">Generating questions for {selectedTopic}...</p>
            </div>
        )}

        {/* Quiz Display */}
        {!loading && questions.length > 0 && (
            <div className="space-y-8 animate-fade-in">
            {questions.map((q, qIdx) => (
                <div key={qIdx} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm transition-shadow hover:shadow-md">
                
                {/* Question Header */}
                <h3 className="text-xl font-bold text-slate-900 mb-6 leading-relaxed">
                    <span className="text-indigo-500 mr-2">Q{qIdx + 1}.</span> 
                    {q.question}
                </h3>
                
                {/* Options Grid */}
                <div className="space-y-3">
                    {q.options.map((opt, oIdx) => {
                    const isSelected = answers[qIdx] === oIdx;
                    const isCorrect = q.correctAnswer === oIdx;
                    const showResult = answers[qIdx] !== undefined;

                    let btnClass = "w-full text-left px-5 py-4 rounded-xl border-2 transition-all font-medium text-slate-600 bg-white border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/30";
                    
                    if (showResult) {
                        if (isCorrect) {
                             btnClass = "w-full text-left px-5 py-4 rounded-xl border-2 bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm";
                        } else if (isSelected) {
                             btnClass = "w-full text-left px-5 py-4 rounded-xl border-2 bg-rose-50 border-rose-500 text-rose-800 shadow-sm";
                        } else {
                             btnClass = "w-full text-left px-5 py-4 rounded-xl border-2 border-slate-100 opacity-50";
                        }
                    } else if (isSelected) {
                        // Selected state before submission (if you wanted to add a 'submit' step, but here we show instant results)
                        btnClass = "w-full text-left px-5 py-4 rounded-xl border-2 border-indigo-500 bg-indigo-50 text-indigo-700";
                    }

                    return (
                        <button 
                        key={oIdx}
                        disabled={showResult}
                        onClick={() => setAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                        className={btnClass}
                        >
                        <div className="flex justify-between items-center">
                            <span className="flex items-center gap-3">
                                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border ${
                                    showResult && isCorrect ? "bg-emerald-200 border-emerald-500 text-emerald-800" :
                                    showResult && isSelected ? "bg-rose-200 border-rose-500 text-rose-800" :
                                    "bg-slate-100 border-slate-300 text-slate-500"
                                }`}>
                                    {String.fromCharCode(65 + oIdx)}
                                </span>
                                {opt}
                            </span>
                            {showResult && isCorrect && <CheckCircle size={20} className="text-emerald-600" />}
                            {showResult && isSelected && !isCorrect && <XCircle size={20} className="text-rose-600" />}
                        </div>
                        </button>
                    );
                    })}
                </div>

                {/* Explanation Box */}
                {answers[qIdx] !== undefined && (
                    <div className="mt-6 p-5 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 leading-relaxed animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Explanation</span>
                    </div>
                    {q.explanation}
                    </div>
                )}
                </div>
            ))}
            </div>
        )}
      </div>
    </div>
  );
}