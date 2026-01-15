"use client";

import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, ChevronRight } from "lucide-react"; // npm install lucide-react

export default function Visualizer({ trace, isPlaying, setIsPlaying }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    let interval;
    if (isPlaying && trace && currentStep < trace.length - 1) {
      interval = setInterval(() => {
        setCurrentStep((prev) => prev + 1);
      }, 2500); // 2.5 seconds per step
    } else if (currentStep >= trace.length - 1) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, trace]);

  if (!trace) return null;

  const stepData = trace[currentStep];

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] border-l border-gray-800">
      
      {/* HEADER */}
      <div className="p-4 border-b border-gray-800 flex justify-between items-center">
        <h3 className="text-indigo-400 font-mono text-sm tracking-wider">AI TUTOR TRACE</h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentStep(0)}
            className="p-2 hover:bg-gray-800 rounded text-gray-400"
          >
            <RotateCcw size={16} />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 hover:bg-indigo-900/30 rounded text-indigo-400"
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
      </div>

      {/* VISUALIZATION AREA */}
      <div className="flex-grow p-6 flex flex-col gap-6 overflow-y-auto">
        
        {/* EXPLANATION CARD */}
        <div className="bg-indigo-900/10 border border-indigo-500/20 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-indigo-300 font-bold uppercase">Step {stepData.step}</span>
          </div>
          <p className="text-gray-200 text-lg leading-relaxed font-medium">
            {stepData.explanation}
          </p>
        </div>

        {/* VARIABLES TABLE */}
        <div className="border border-gray-800 rounded-lg overflow-hidden">
          <div className="bg-gray-900 px-4 py-2 text-xs text-gray-400 font-mono uppercase border-b border-gray-800">
            Memory Snapshot
          </div>
          <div className="p-4 bg-black/50 space-y-3">
            {Object.entries(stepData.variables).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center border-b border-gray-800 pb-2 last:border-0">
                <span className="text-pink-500 font-mono">{key}</span>
                <span className="text-green-400 font-mono">{value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* PROGRESS BAR */}
      <div className="h-1 bg-gray-800 w-full">
        <div 
          className="h-full bg-indigo-500 transition-all duration-500"
          style={{ width: `${((currentStep + 1) / trace.length) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}