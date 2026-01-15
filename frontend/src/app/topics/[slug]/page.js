'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Circle, ArrowLeft } from "lucide-react"; 
import Link from 'next/link';

export default function TopicPage() {
  const params = useParams();
  const router = useRouter();
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Safe slug retrieval
  const slug = params?.slug || "";
  const topicName = slug ? slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : "Topic";

  useEffect(() => {
    if (!slug) return;

    const fetchProblems = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:5001/api/problems?topic=${slug}`);
        
        if (!res.ok) throw new Error("Failed to fetch data");
        
        const data = await res.json();
        
        if (!Array.isArray(data)) {
           setProblems([]); 
           return;
        }

        setProblems(data);
      } catch (err) {
        console.error(err);
        setError("Could not load problems.");
      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, [slug]);

  if (error) return <div className="p-10 text-center text-red-500 bg-slate-50 min-h-screen">{error}</div>;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* NAVBAR */}
      <nav className="h-[60px] bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center px-6 sticky top-0 z-50">
          <button 
            onClick={() => router.back()} 
            className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors text-sm font-medium"
          >
            <ArrowLeft size={16} /> Back to Home
          </button>
      </nav>

      <div className="max-w-[1200px] mx-auto p-6 lg:p-8">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              {topicName} <span className="text-slate-400 font-normal">({problems.length})</span>
            </h1>
            <p className="text-slate-500 mt-1">Curated list of problems for {topicName}</p>
          </div>
        </div>

        {/* Loading State */}
        {loading && <div className="text-center py-20 text-slate-400 animate-pulse">Fetching problems...</div>}

        {/* Empty State */}
        {!loading && problems.length === 0 && (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-400 mb-2">No problems found for "{topicName}".</p>
          </div>
        )}

        {/* Problems List */}
        {!loading && problems.length > 0 && (
          <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm">
             <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
               <div className="col-span-1">Status</div>
               <div className="col-span-7">Title</div>
               <div className="col-span-2 text-right">Acceptance</div>
               <div className="col-span-2 text-right">Difficulty</div>
             </div>
             
             <div className="divide-y divide-slate-100">
               {problems.map((p, idx) => (
                 <div key={p.titleSlug || idx} className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-slate-50 transition-colors group">
                   
                   <div className="col-span-1">
                     <Circle size={18} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                   </div>

                   <div className="col-span-7 flex items-center gap-2 truncate">
                     <Link 
                       href={`/problems/${p.titleSlug}`} 
                       className="text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors truncate block"
                     >
                       {p.title}
                     </Link>
                     {/* Tags Badge */}
                     <div className="flex gap-1 ml-2">
                        {p.topicTags && p.topicTags.slice(0,2).map(tag => (
                            <span key={tag.slug} className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 border border-slate-200 rounded-full">
                                {tag.name}
                            </span>
                        ))}
                     </div>
                   </div>

                   <div className="col-span-2 text-right text-sm text-slate-500 font-mono">
                     {p.acceptanceRate ? `${p.acceptanceRate.toFixed(1)}%` : "N/A"}
                   </div>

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
        )}

      </div>
    </div>
  );
}