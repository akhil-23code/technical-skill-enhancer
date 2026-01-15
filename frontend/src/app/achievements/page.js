"use client";
import React, { useState, useEffect } from "react";
import { TrendingUp, Award, Zap, Calendar, ArrowLeft, Loader2, Trophy, Target, Flame } from "lucide-react";
import Link from "next/link";

export default function Achievements() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:5001/api/achievements');
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Failed to load achievements", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-slate-500">
            <Loader2 size={32} className="animate-spin text-indigo-600 mb-2" />
            <p className="text-sm font-medium">Loading Analytics...</p>
        </div>
    );
  }

  if (!data) return <div className="min-h-screen bg-slate-50 p-10 text-rose-500 text-center">Failed to load data. Is backend running?</div>;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      
      {/* Header */}
      <div className="max-w-6xl mx-auto pt-8 px-6 mb-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        
        <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-emerald-100 rounded-xl">
                <TrendingUp className="text-emerald-600" size={28} />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Your Achievements
            </h1>
        </div>
        <p className="text-slate-500 text-lg ml-16">
           Track your progress, consistency, and problem-solving milestones.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 space-y-8 animate-fade-in">

        {/* TOP STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <StatCard 
            icon={<Zap size={20} className="text-amber-600"/>} 
            bg="bg-amber-100"
            label="Current Streak" 
            value={`${data.streak} Days`} 
          />
          <StatCard 
            icon={<Target size={20} className="text-indigo-600"/>} 
            bg="bg-indigo-100"
            label="Total Solved" 
            value={data.totalSolved} 
          />
          <StatCard 
            icon={<Trophy size={20} className="text-emerald-600"/>} 
            bg="bg-emerald-100"
            label="Global Rank" 
            value={`#${data.globalRank}`} 
          />
          <StatCard 
            icon={<Calendar size={20} className="text-rose-600"/>} 
            bg="bg-rose-100"
            label="Active Days" 
            value="45" 
          />
        </div>

        {/* MAIN DASHBOARD */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT: SOLVED BREAKDOWN (With CSS Donut Chart) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-1 flex flex-col">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                Problem Breakdown
            </h3>
            
            {/* CSS DONUT CHART */}
            <div className="flex justify-center mb-8 relative">
                <DonutChart easy={data.easy} medium={data.medium} hard={data.hard} total={data.totalSolved} />
                <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                    <span className="text-3xl font-bold text-slate-800">{data.totalSolved}</span>
                    <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Solved</span>
                </div>
            </div>

            <div className="space-y-4 mb-8">
              <ProgressItem label="Easy" count={data.easy} total={data.totalSolved} color="bg-emerald-500" textColor="text-emerald-600" />
              <ProgressItem label="Medium" count={data.medium} total={data.totalSolved} color="bg-amber-500" textColor="text-amber-600" />
              <ProgressItem label="Hard" count={data.hard} total={data.totalSolved} color="bg-rose-500" textColor="text-rose-600" />
            </div>
            
            <div className="mt-auto pt-6 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider">Recent Badges</h4>
              <div className="flex flex-wrap gap-2">
                {data.recentBadges.map((badge, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-50 text-xs font-bold text-slate-600 rounded-full border border-slate-200 flex items-center gap-1.5 shadow-sm">
                    <Award size={12} className="text-amber-500" /> {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: ACTIVITY HEATMAP */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                   <Flame size={18} className="text-orange-500" /> Submission Activity
                </h3>
                <span className="text-xs font-medium text-slate-500">Last 365 Days</span>
            </div>
            
            <div className="flex-1 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100 p-4 overflow-x-auto">
                <div className="grid grid-rows-7 grid-flow-col gap-1">
                {data.activity.map((day, i) => {
                    // Color logic for Light Theme (Emerald Scale)
                    let color = "bg-slate-200"; // Empty
                    if (day.count > 0) color = "bg-emerald-200";
                    if (day.count > 2) color = "bg-emerald-300";
                    if (day.count > 4) color = "bg-emerald-400";
                    if (day.count > 6) color = "bg-emerald-500";
                    if (day.count > 8) color = "bg-emerald-600";

                    return (
                    <div 
                        key={i} 
                        title={`${day.date}: ${day.count} submissions`}
                        className={`w-3 h-3 rounded-sm ${color} transition-all hover:scale-125 hover:z-10 cursor-pointer`}
                    />
                    );
                })}
                </div>
            </div>

            <div className="flex items-center justify-end gap-2 mt-4 text-xs text-slate-400 font-medium">
                <span>Less</span>
                <div className="w-3 h-3 bg-slate-200 rounded-sm"></div>
                <div className="w-3 h-3 bg-emerald-200 rounded-sm"></div>
                <div className="w-3 h-3 bg-emerald-400 rounded-sm"></div>
                <div className="w-3 h-3 bg-emerald-600 rounded-sm"></div>
                <span>More</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---

function StatCard({ icon, label, value, bg }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 transition-transform hover:scale-[1.02]">
      <div className={`p-3 rounded-xl ${bg}`}>{icon}</div>
      <div>
        <div className="text-2xl font-bold text-slate-900 leading-none mb-1">{value}</div>
        <div className="text-xs text-slate-500 uppercase font-bold tracking-wide">{label}</div>
      </div>
    </div>
  );
}

function ProgressItem({ label, count, total, color, textColor }) {
  const percentage = total > 0 ? (count / total) * 100 : 0;
  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-slate-600 font-bold">{label}</span>
        <span className={`font-mono font-bold ${textColor}`}>
            {count} <span className="text-slate-300 text-xs font-normal">/ {total}</span>
        </span>
      </div>
      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-100">
        <div className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}

// Custom CSS Donut Chart Component
function DonutChart({ easy, medium, hard, total }) {
    if (total === 0) return <div className="w-40 h-40 rounded-full border-4 border-slate-100"></div>;

    const easyDeg = (easy / total) * 360;
    const mediumDeg = (medium / total) * 360;
    const hardDeg = (hard / total) * 360;

    const gradient = `conic-gradient(
        #10b981 0deg ${easyDeg}deg, 
        #f59e0b ${easyDeg}deg ${easyDeg + mediumDeg}deg, 
        #f43f5e ${easyDeg + mediumDeg}deg 360deg
    )`;

    return (
        <div className="w-40 h-40 rounded-full relative" style={{ background: gradient }}>
            {/* Inner White Circle to make it a donut */}
            <div className="absolute inset-4 bg-white rounded-full"></div>
        </div>
    );
}