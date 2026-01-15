'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const ALL_TOPICS = [
  { name: 'Array', slug: 'array' },
  { name: 'String', slug: 'string' },
  { name: 'Hash Table', slug: 'hash-table' },
  { name: 'Dynamic Programming', slug: 'dynamic-programming' },
  { name: 'Math', slug: 'math' },
  { name: 'Sorting', slug: 'sorting' },
  { name: 'Greedy', slug: 'greedy' },
  { name: 'Depth-First Search', slug: 'depth-first-search' },
  { name: 'Binary Search', slug: 'binary-search' },
  { name: 'Database', slug: 'database' },
  { name: 'Breadth-First Search', slug: 'breadth-first-search' },
  { name: 'Tree', slug: 'tree' },
  { name: 'Matrix', slug: 'matrix' },
  { name: 'Two Pointers', slug: 'two-pointers' }
];

export default function TopicsBar() {
  const [expanded, setExpanded] = useState(false);
  const router = useRouter();

  // Show first 6 if not expanded, otherwise show all
  const displayedTopics = expanded ? ALL_TOPICS : ALL_TOPICS.slice(0, 6);

  return (
    <div className="w-full mb-8">
      <div className="flex flex-wrap gap-3">
        {displayedTopics.map((topic) => (
          <button
            key={topic.slug}
            onClick={() => router.push(`/topics/${topic.slug}`)}
            className="px-4 py-2 bg-white text-slate-600 hover:text-indigo-600 hover:border-indigo-400 border border-slate-200 rounded-full text-sm font-medium transition-all shadow-sm hover:shadow-md"
          >
            {topic.name}
          </button>
        ))}

        {/* The Toggle Button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="px-4 py-2 bg-transparent text-indigo-600 hover:text-indigo-700 text-sm font-semibold flex items-center gap-1 hover:underline"
        >
          {expanded ? 'Show Less' : 'More Topics...'}
        </button>
      </div>
    </div>
  );
}