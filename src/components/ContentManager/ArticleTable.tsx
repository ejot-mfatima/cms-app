import type { Article } from '../../types';
import ArticleRow from './ArticleRow';

interface ArticleTableProps {
  articles: Article[];
  onDelete: (id: string) => void;
}

export default function ArticleTable({ articles, onDelete }: ArticleTableProps) {
  if (articles.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400 text-sm">No articles found.</div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            {['Title', 'Author', 'Category', 'Status', 'Updated', ''].map((h) => (
              <th
                key={h}
                className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {articles.map((article) => (
            <ArticleRow key={article.id} article={article} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
