"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ArrayVisualizer({ data, pointers, highlights, history }) {
  return (
    <div className="flex flex-col gap-12 items-center justify-center h-full w-full">
      
      {/* 1. THE MAIN ARRAY */}
      <div className="relative flex gap-4">
        <AnimatePresence>
          {data.map((val, index) => {
            const isHighlighted = highlights.includes(index);
            const isSuccess = highlights.includes("SUCCESS") && isHighlighted;
            
            return (
              <motion.div
                key={`item-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ 
                  scale: isHighlighted ? 1.1 : 1,
                  borderColor: isSuccess ? "#4ade80" : isHighlighted ? "#6366f1" : "#333",
                  backgroundColor: isHighlighted ? "rgba(99, 102, 241, 0.2)" : "rgba(0,0,0,0.5)",
                  boxShadow: isHighlighted ? "0 0 20px rgba(99, 102, 241, 0.5)" : "none"
                }}
                className="w-16 h-16 flex items-center justify-center border-2 rounded-lg text-xl font-bold font-mono text-white relative"
              >
                {val}
                
                {/* Index Label */}
                <span className="absolute -top-6 text-xs text-gray-500 font-mono">
                  {index}
                </span>

                {/* POINTERS (i, j) */}
                {Object.entries(pointers).map(([name, pos]) => (
                  pos === index && (
                    <motion.div
                      key={name}
                      layoutId={`pointer-${name}`}
                      className="absolute -bottom-10 flex flex-col items-center"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                      <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-indigo-400 mb-1"></div>
                      <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-0.5 rounded">
                        {name}
                      </span>
                    </motion.div>
                  )
                ))}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* 2. THE HASH MAP (History) */}
      {history && (
        <div className="w-full max-w-sm">
          <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-4 text-center">Hash Map Storage</h4>
          <div className="grid grid-cols-2 gap-2">
            <AnimatePresence>
              {Object.entries(history).map(([key, val]) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-between px-4 py-2 bg-gray-900 border border-gray-700 rounded text-sm font-mono"
                >
                  <span className="text-gray-400">Key: <span className="text-white">{key}</span></span>
                  <span className="text-gray-600">→</span>
                  <span className="text-gray-400">Idx: <span className="text-indigo-400">{val}</span></span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

    </div>
  );
}