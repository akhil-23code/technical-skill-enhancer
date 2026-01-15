"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import CodeEditor from "../../../components/CodeEditor";
import { 
  Sparkles, Briefcase, Building2, User, ChevronRight, 
  Play, Send, RotateCcw, CheckCircle, XCircle, ArrowLeft, Loader2
} from "lucide-react";

export default function ProblemPage() {
  const params = useParams();
  const router = useRouter();
  
  // Data State
  const [problem, setProblem] = useState(null);
  const [snippets, setSnippets] = useState([]); 
  const [language, setLanguage] = useState("javascript"); 
  const [code, setCode] = useState("// Loading starter code...");
  
  // UI State
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  // Story Mode State
  const [story, setStory] = useState(null);
  const [storyLoading, setStoryLoading] = useState(false);
  const [showStoryPanel, setShowStoryPanel] = useState(false); 

  // 1. Fetch Problem Data
  useEffect(() => {
    if (!params.slug) return;
    const fetchProblem = async () => {
      try {
        const res = await fetch(`http://localhost:5001/api/problems/${params.slug}`);
        const data = await res.json();
        
        if (!res.ok || data.error) throw new Error(data.error || "Failed");
        
        setProblem(data);
        const fetchedSnippets = data.codeSnippets || [];
        setSnippets(fetchedSnippets);

        // Default to JavaScript
        const jsSnippet = fetchedSnippets.find(s => s.langSlug === "javascript");
        if (jsSnippet) setCode(jsSnippet.code);
        else setCode("// No starter code available.");

      } catch (err) {
        setFetchError(err.message);
      }
    };
    fetchProblem();
  }, [params.slug]);

  // 2. Language Switcher
  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    const langMap = { "javascript": "javascript", "python": "python3", "java": "java", "cpp": "cpp", "c": "c" };
    const targetSlug = langMap[newLang] || newLang;

    const snippet = snippets.find(s => s.langSlug === targetSlug);
    if (snippet) setCode(snippet.code);
    else setCode(`// Starter code for ${newLang} not found.`);
    
    setOutput(null);
  };

  // 3. Run Code
  const handleRunCode = async () => {
    setLoading(true);
    setOutput(null);
    try {
      const response = await fetch("http://localhost:5001/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language, problemId: params.slug }),
      });
      const data = await response.json();
      setOutput(data);
    } catch (error) {
      setOutput({ error: "Execution Failed" });
    } finally {
      setLoading(false);
    }
  };

  // 4. Submit Code
  const handleSubmitCode = async () => {
    setSubmitting(true);
    setOutput(null); 
    try {
      const response = await fetch("http://localhost:5001/api/execute/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language, problemId: params.slug }),
      });
      const data = await response.json();
      setOutput(data); 
    } catch (error) {
      setOutput({ error: "Submission Failed" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleConvertStory = async () => {
    setShowStoryPanel(true);
    if (story) return;
    setStoryLoading(true);
    try {
      const res = await fetch("http://localhost:5001/api/ai-features/interview-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: problem.title, description: problem.description }),
      });
      const data = await res.json();
      setStory(data);
    } catch (err) { console.error(err); } 
    finally { setStoryLoading(false); }
  };

  if (fetchError) return <div className="text-rose-500 p-10 font-mono bg-slate-50 h-screen">Error: {fetchError}</div>;
  if (!problem) return <div className="text-slate-400 p-10 font-mono animate-pulse bg-slate-50 h-screen">Loading Problem Data...</div>;

  return (
    <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-60px)] h-auto bg-slate-50 overflow-hidden font-sans relative">
      
      {/* --- FIX 1: USE FIXED POSITIONING (Z-Index 50) --- */}
      {/* Dark Overlay */}
      {showStoryPanel && (
        <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[49] transition-opacity"
            onClick={() => setShowStoryPanel(false)}
        />
      )}

      {/* Slide-Over Panel */}
      <div 
        style={{ backgroundColor: '#ffffff' }} // Force White Background inline
        className={`fixed top-0 right-0 h-full w-full md:w-[500px] border-l border-slate-200 shadow-2xl z-[50] transform transition-transform duration-300 ease-in-out flex flex-col ${
          showStoryPanel ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="h-16 flex-shrink-0 flex items-center justify-between px-6 border-b border-slate-100 bg-gradient-to-r from-amber-50 to-white">
          <div className="flex items-center gap-2 text-amber-700 font-bold">
            <Briefcase size={20} /> 
            <span>Interview Simulation</span>
          </div>
          <button 
            onClick={() => setShowStoryPanel(false)} 
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-white">
          {storyLoading ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center text-amber-600/70">
              <Loader2 size={40} className="animate-spin text-amber-500" />
              <p className="text-sm font-medium animate-pulse">Connecting with Hiring Manager...</p>
            </div>
          ) : story ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-5">
              
              {/* Company Role Card */}
              <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white text-2xl shadow-sm">
                  {story.company[0]}
                </div>
                <div>
                  <h3 className="text-slate-900 font-extrabold text-xl">{story.company}</h3>
                  <p className="text-sm text-slate-500 flex items-center gap-1.5 font-medium mt-1">
                    <Building2 size={14} /> {story.role}
                  </p>
                </div>
              </div>

              {/* Scenario Chat Bubble */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                  <User size={18} className="text-slate-400" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="text-[11px] text-slate-400 font-bold ml-4 uppercase tracking-wider">Hiring Manager</div>
                  <div className="bg-white p-5 rounded-3xl rounded-tl-sm border border-slate-200 text-sm leading-7 text-slate-600 shadow-sm relative">
                    {story.scenario}
                  </div>
                </div>
              </div>

              {/* Task Chat Bubble */}
              <div className="flex gap-4">
                 <div className="w-10 h-10 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center shrink-0 shadow-sm">
                  <Briefcase size={18} className="text-amber-600" />
                </div>
                <div className="space-y-1 flex-1">
                   <div className="text-[11px] text-amber-600/70 font-bold ml-4 uppercase tracking-wider">The Challenge</div>
                   <div className="bg-amber-50/80 p-5 rounded-3xl rounded-tl-sm border border-amber-200/60 text-sm leading-7 text-slate-700 shadow-sm relative">
                    <span className="text-amber-700 font-bold block mb-3 text-base">Your Task:</span>
                    {story.task}
                  </div>
                </div>
              </div>

              {/* Constraints Box */}
              <div className="p-5 rounded-2xl bg-rose-50/50 border border-rose-100/80">
                <h4 className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <XCircle size={14} /> Technical Constraints
                </h4>
                <p className="text-sm text-rose-800 leading-relaxed font-medium">{story.constraints}</p>
              </div>

              <button 
                onClick={() => setShowStoryPanel(false)} 
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-200/50 text-sm flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                Accept Challenge <ArrowLeft className="rotate-180" size={16}/>
              </button>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-10 text-center">
              <Sparkles size={40} className="text-slate-300 mb-4" />
              <h3 className="text-slate-700 font-bold mb-2">Ready to Interview?</h3>
              <p className="text-slate-500 text-sm mb-6">Click the button above to generate a real-world FAANG interview scenario for this problem.</p>
              <button onClick={handleConvertStory} className="text-indigo-600 hover:text-indigo-800 font-bold text-sm underline underline-offset-4">Start Interview Mode</button>
            </div>
          )}
        </div>
      </div>

      {/* --- LEFT PANEL: DESCRIPTION --- */}
      <div className="w-full lg:w-[40%] flex flex-col border-r border-slate-200 bg-white h-full overflow-hidden">
        {/* Header with BACK BUTTON */}
        <div className="p-5 border-b border-slate-100 flex-shrink-0 bg-slate-50/50">
          <button 
             onClick={() => router.back()} 
             className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors text-xs font-bold uppercase tracking-wider mb-5 group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to problems
          </button>

          <div className="flex justify-between items-start mb-4">
            <h1 className="text-2xl font-extrabold text-slate-900 leading-tight tracking-tight">{problem.title}</h1>
            
            <button 
              onClick={handleConvertStory}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm border ${
                showStoryPanel 
                ? "bg-amber-50 text-amber-700 border-amber-200 shadow-amber-100" 
                : "bg-white text-slate-600 border-slate-200 hover:border-amber-300 hover:text-amber-600 hover:shadow-md"
              }`}
            >
              <Sparkles size={14} className={showStoryPanel ? "text-amber-500" : ""} /> 
              {showStoryPanel ? "Interview Active" : "Interview Mode"}
            </button>
          </div>

          <div className="flex items-center gap-3">
             <span className={`px-3 py-1 text-xs font-bold rounded-full border shadow-sm ${
                problem.difficulty === "Easy" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                problem.difficulty === "Medium" ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                "bg-rose-50 text-rose-700 border-rose-200"
            }`}>
              {problem.difficulty}
            </span>
          </div>
        </div>

        {/* Scrollable Description */}
        <div className="flex-grow overflow-y-auto p-6 custom-scrollbar bg-white">
           <div 
             className="prose prose-sm prose-slate max-w-none text-slate-600 leading-relaxed"
             dangerouslySetInnerHTML={{ __html: problem.description }} 
           />
        </div>

        {/* Console Output */}
        {output && (
          <div className="flex-shrink-0 p-0 border-t border-slate-200 bg-slate-50 font-mono text-xs shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] max-h-[200px] flex flex-col transition-all">
            <div className="flex justify-between items-center px-4 py-2 border-b border-slate-200 bg-slate-100/80">
              <span className="text-slate-500 uppercase font-bold text-[10px] tracking-wider flex items-center gap-2">
                <ChevronRight size={12} /> Terminal
              </span>
              <button onClick={() => setOutput(null)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <XCircle size={14} />
              </button>
            </div>
            
            <div className="p-4 overflow-y-auto custom-scrollbar bg-slate-50/50">
                {output.error ? (
                <div className="text-rose-600 whitespace-pre-wrap font-medium">{output.error}</div>
                ) : (
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        {output.status === "Accepted" 
                          ? <CheckCircle size={16} className="text-emerald-500" /> 
                          : <XCircle size={16} className="text-rose-500" />}
                        <span className={`font-bold text-sm ${output.status === "Accepted" ? "text-emerald-700" : "text-rose-700"}`}>
                          {output.status}
                        </span>
                        {output.executionTime && <span className="text-slate-400 text-[10px] ml-2">({output.executionTime})</span>}
                    </div>
                    
                    {output.result && (
                      <div className="text-slate-700 whitespace-pre-wrap pl-6 border-l-2 border-slate-200 py-1">
                        {output.result}
                      </div>
                    )}
                </div>
                )}
            </div>
          </div>
        )}
      </div>

      {/* --- RIGHT PANEL: EDITOR --- */}
      <div className="w-full lg:w-[60%] flex flex-col bg-white h-[600px] lg:h-full relative border-t lg:border-t-0 lg:border-l border-slate-200 shadow-[-1px_0_6px_rgba(0,0,0,0.02)] z-0">
        
        {/* Editor Toolbar */}
        <div className="h-14 bg-white/80 backdrop-blur-sm border-b border-slate-200 flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
                <select 
                    value={language}
                    onChange={(e) => handleLanguageChange(e.target.value)}
                    className="appearance-none bg-white text-slate-700 text-xs font-bold pl-3 pr-8 py-2 rounded-lg border border-slate-200 hover:border-indigo-300 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 cursor-pointer transition-all"
                >
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                    <option value="c">C</option>
                </select>
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-400">
                    <ChevronRight size={14} className="rotate-90" />
                </div>
            </div>
          </div>

          <div className="flex gap-2">
             <button onClick={handleRunCode} disabled={loading} className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 rounded-lg text-xs font-bold transition-all border border-slate-200 active:scale-95">
                {loading ? <Loader2 size={14} className="animate-spin"/> : <Play size={14} fill="currentColor" />} Run
              </button>
              <button onClick={handleSubmitCode} disabled={submitting || loading} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-white transition-all shadow-sm active:scale-95 ${submitting ? 'bg-indigo-400 cursor-wait' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200'}`}>
                {submitting ? "Judging..." : <>Submit <Send size={14} /></>}
              </button>
          </div>
        </div>

        {/* Monaco Editor Container */}
        <div className="flex-1 w-full h-full relative bg-white/50">
           <CodeEditor code={code} setCode={setCode} language={language} />
        </div>
      </div>

    </div>
  );
}