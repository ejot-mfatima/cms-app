import CmsDashboard from './components/CmsDashboard';
import ContentManager from './components/ContentManager';

// Standalone shell for local development — not used when loaded as a remote.
export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">CMS App</h1>
          <p className="text-slate-500 text-sm mt-0.5">Standalone development mode — port 3001</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <CmsDashboard />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200">
          <ContentManager />
        </div>
      </div>
    </div>
  );
}
