import type { Article } from '../../types';

interface ArticleRowProps {
  article: Article;
  onDelete: (id: string) => void;
}

const STATUS_STYLES: Record<Article['status'], string> = {
  published: 'bg-green-50 text-green-700',
  draft: 'bg-amber-50 text-amber-700',
  archived: 'bg-slate-100 text-slate-500',
};

export default function ArticleRow({ article, onDelete }: ArticleRowProps) {
  return (
    <tr className="hover:bg-slate-50 transition-colors">
      <td className="px-4 py-3 font-medium text-slate-700">{article.title}</td>
      <td className="px-4 py-3 text-slate-500">{article.author}</td>
      <td className="px-4 py-3 text-slate-500">{article.category}</td>
      <td className="px-4 py-3">
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${STATUS_STYLES[article.status]}`}
        >
          {article.status}
        </span>
      </td>
      <td className="px-4 py-3 text-slate-400 text-xs">{article.updatedAt}</td>
      <td className="px-4 py-3 text-right">
        <button
          onClick={() => onDelete(article.id)}
          className="text-xs text-slate-400 hover:text-red-500 transition-colors"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
