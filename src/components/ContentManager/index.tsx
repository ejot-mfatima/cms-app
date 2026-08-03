import { useState } from 'react';
import ArticleTable from './ArticleTable';
import type { Article } from '../../types';

const INITIAL_ARTICLES: Article[] = [
  { id: '1', title: 'Getting Started with Micro Frontends', author: 'Alice', status: 'published', category: 'Architecture', updatedAt: '2026-08-01' },
  { id: '2', title: 'Vite Module Federation Guide', author: 'Bob', status: 'published', category: 'Tutorial', updatedAt: '2026-07-28' },
  { id: '3', title: 'React 18 Concurrent Features', author: 'Alice', status: 'draft', category: 'React', updatedAt: '2026-07-25' },
  { id: '4', title: 'Tailwind CSS Best Practices', author: 'Carol', status: 'published', category: 'CSS', updatedAt: '2026-07-20' },
  { id: '5', title: 'TypeScript Advanced Patterns', author: 'Bob', status: 'draft', category: 'TypeScript', updatedAt: '2026-07-15' },
  { id: '6', title: 'Micro Frontend Testing Strategies', author: 'Carol', status: 'archived', category: 'Testing', updatedAt: '2026-07-10' },
];

type FilterStatus = 'all' | Article['status'];

const FILTERS: { label: string; value: FilterStatus }[] = [
  { label: 'All', value: 'all' },
  { label: 'Published', value: 'published' },
  { label: 'Draft', value: 'draft' },
  { label: 'Archived', value: 'archived' },
];

export default function ContentManager() {
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [filter, setFilter] = useState<FilterStatus>('all');

  const filtered =
    filter === 'all' ? articles : articles.filter((a) => a.status === filter);

  const handleDelete = (id: string) =>
    setArticles((prev) => prev.filter((a) => a.id !== id));

  return (
    <div className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-700">Content Manager</h3>
        <button className="text-sm bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors">
          + New Article
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`text-xs px-3 py-1.5 rounded-full transition-colors font-medium ${
              filter === f.value
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ArticleTable articles={filtered} onDelete={handleDelete} />
    </div>
  );
}
