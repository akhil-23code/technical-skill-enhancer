"use client";

import React from "react";
import Editor from "@monaco-editor/react";

export default function CodeEditor({ code, setCode, language = "javascript" }) {
  
  const handleEditorChange = (value) => {
    setCode(value || "");
  };

  return (
    <div className="h-full w-full flex flex-col bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm">
      {/* Header Bar */}
      <div className="flex justify-between items-center px-4 py-2 bg-slate-50 border-b border-slate-200">
        <span className="text-slate-500 text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-2">
          {/* Small dot indicator for active file */}
          <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
          {language === 'c' || language === 'cpp' ? 'C++' : language}
        </span>
        
        {/* Subtle Window Controls */}
        <div className="flex gap-1.5 opacity-50">
           <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
           <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
           <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
        </div>
      </div>

      <Editor
        height="100%"
        // Handle C/C++ mapping for Monaco
        language={language === 'c' || language === 'cpp' ? 'cpp' : language}
        value={code} 
        theme="light" // <--- Light Mode
        onChange={handleEditorChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          padding: { top: 16, bottom: 16 },
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          renderLineHighlight: "line",
          lineNumbers: "on",
          folding: true,
          lineDecorationsWidth: 10,
        }}
      />
    </div>
  );
}