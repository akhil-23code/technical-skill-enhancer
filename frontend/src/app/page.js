"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Code, Circle, BookOpen, Briefcase, TrendingUp
} from "lucide-react";
import TopicsBar from '../components/TopicsBar';

// Helper for real URLs
const toSlug = (title) => title.toLowerCase().replace(/ /g, "-").replace(/[()]/g, "");

export default function Home() {
  const [problems, setProblems] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // --- EXISTING LOGIC: Dummy Data Generation ---
    const titles = [
      "Two Sum", "Add Two Numbers", "Longest Substring Without Repeating Characters", 
      "Median of Two Sorted Arrays", "Longest Palindromic Substring", "Zigzag Conversion", 
      "Reverse Integer", "String to Integer (atoi)", "Palindrome Number", 
      "Regular Expression Matching", "Container With Most Water", "Integer to Roman", 
      "Roman to Integer", "Longest Common Prefix", "3Sum"
    ];

    const data = Array.from({ length: 50 }, (_, i) => {
      const title = titles[i % titles.length];
      return {
        id: i + 1,
        title: title,
        slug: toSlug(title),
        difficulty: ["Easy", "Medium", "Hard"][i % 3],
        acceptance: `${((i * 7) % 40) + 30}.${i % 9}%`,
        status: "todo",
        isPremium: false
      };
    });
    setProblems(data);
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-slate-50" />;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 flex flex-col">
      
      {/* --- 1. TOP NAVIGATION BAR --- */}
      {/* Centered Title */}
      <nav className="h-[60px] bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-center px-6 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm shadow-indigo-200">
            <Code size={20} className="text-white" />
          </div>
          <span className="font-extrabold text-2xl text-slate-900 tracking-tight">AlgoMaster</span>
        </div>
      </nav>

      {/* --- 2. MAIN LAYOUT --- */}
      <div className="max-w-[1200px] w-full mx-auto p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* === CENTER PANEL === */}
        <main className="lg:col-span-9 flex flex-col gap-8">
          
          {/* HERO CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link href="/core-subjects" className="block group hover:no-underline">
              <HeroCard 
                icon={<BookOpen size={24} className="text-blue-600" />}
                title="Core Subjects"
                subtitle="Master CS Fundamentals"
                color="bg-white border-slate-200 hover:border-blue-400 hover:shadow-md"
                bgIcon="bg-blue-50"
              />
            </Link>

            <Link href="/roadmap-generator" className="block group hover:no-underline">
              <HeroCard 
                icon={<Briefcase size={24} className="text-amber-600" />}
                title="Job Roadmap"
                subtitle="Personalized Study Plans"
                color="bg-white border-slate-200 hover:border-amber-400 hover:shadow-md"
                bgIcon="bg-amber-50"
              />
            </Link>

            <Link href="/achievements" className="block group hover:no-underline">
              <HeroCard 
                icon={<TrendingUp size={24} className="text-emerald-600" />}
                title="Achievements"
                subtitle="Track your progress"
                color="bg-white border-slate-200 hover:border-emerald-400 hover:shadow-md"
                bgIcon="bg-emerald-50"
              />
            </Link>
          </div>

          {/* --- TOPICS BAR --- */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">
                Explore Topics
              </h2>
            </div>
            <TopicsBar />
          </div>

          <div>
             <h2 className="text-2xl font-bold text-slate-900 mb-4">Problem Set</h2>
             
             {/* PROBLEMS TABLE */}
             <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <div className="col-span-1">Status</div>
                  <div className="col-span-7">Title</div>
                  <div className="col-span-2 text-right">Acceptance</div>
                  <div className="col-span-2 text-right">Difficulty</div>
                </div>
                
                {/* Table Body */}
                <div className="divide-y divide-slate-100">
                  {problems.map((p, idx) => (
                    <div key={p.id} className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-slate-50 transition-colors group">
                      
                      <div className="col-span-1">
                        <Circle size={18} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                      </div>

                      {/* Title Link */}
                      <div className="col-span-7 flex items-center gap-2 truncate">
                        <Link 
                          href={`/problems/${p.slug}`} 
                          className="text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors truncate block"
                        >
                          {p.id}. {p.title}
                        </Link>
                      </div>

                      <div className="col-span-2 text-right text-sm text-slate-500 font-mono">{p.acceptance}</div>

                      {/* DIFFICULTY - Clean Text Style */}
                      <div className="col-span-2 text-right">
                        <span className={`text-sm font-medium ${
                           p.difficulty === 'Easy' ? 'text-green-600' :
                           p.difficulty === 'Medium' ? 'text-yellow-600' :
                           'text-red-600'
                        }`}>
                          {p.difficulty}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>

        </main>
      </div>
    </div>
  );
}

function HeroCard({ icon, title, subtitle, color, bgIcon }) {
  return (
    <div className={`h-[110px] rounded-xl p-5 relative overflow-hidden transition-all duration-200 border ${color}`}>
       <div className="flex flex-col justify-between h-full relative z-10">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${bgIcon}`}>
            {icon}
          </div>
          <div>
            <h3 className="text-slate-900 font-bold text-base leading-tight group-hover:text-indigo-600 transition-colors">{title}</h3>
            {subtitle && <p className="text-slate-500 text-xs mt-1">{subtitle}</p>}
          </div>
       </div>
    </div>
  );
}