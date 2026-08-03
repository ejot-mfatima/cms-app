import StatsCard from './StatsCard';
import type { CmsStats } from '../../types';

const STATS: CmsStats = {
  totalArticles: 148,
  published: 102,
  drafts: 31,
  authors: 15,
};

export default function CmsDashboard() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold text-slate-700">CMS Stats</h3>
        <p className="text-xs text-slate-400 mt-0.5">Content overview</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <StatsCard label="Total Articles" value={STATS.totalArticles} color="indigo" icon="📄" />
        <StatsCard label="Published" value={STATS.published} color="green" icon="✅" />
        <StatsCard label="Drafts" value={STATS.drafts} color="amber" icon="✏️" />
        <StatsCard label="Authors" value={STATS.authors} color="blue" icon="👤" />
      </div>
    </div>
  );
}
