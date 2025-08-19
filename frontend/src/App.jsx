import { useEffect, useState } from 'react';
import KanbanBoard from './components/KanbanBoard.jsx';
import Analytics from './components/Analytics.jsx';
import Filters from './components/Filters.jsx';
import AddApplicationModal from "./components/AddApplicationModel.jsx";
import ThemeToggle from './components/ThemeToggle.jsx';
import { listApplications, getAnalytics } from './api.js';
import useTheme from './useTheme';

export default function App() {
  const [apps, setApps] = useState([]);
  const [analytics, setAnalytics] = useState({ byStage: [], byRole: [], avgExperience: 0 });
  const [filters, setFilters] = useState({ q: '', role: '', status: '', minExp: '', maxExp: '' });
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useTheme(); 

  const load = async () => {
    const [a, an] = await Promise.all([
      listApplications(filters),
      getAnalytics(),
    ]);
    setApps(a);
    setAnalytics(an);
  };

  useEffect(() => { load(); }, [JSON.stringify(filters)]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-50">
      <header className="sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <h1 className="text-2xl font-bold">Mini ATS</h1>
          <span className="text-sm opacity-70">Kanban + Analytics</span>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900"
            >
              Add
            </button>
            <ThemeToggle dark={dark} setDark={setDark} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 grid md:grid-cols-3 gap-4">
        <section className="md:col-span-2 space-y-4">
          <Filters value={filters} onChange={setFilters} />
          <KanbanBoard items={apps} onChanged={load} />
        </section>
        <aside className="md:col-span-1">
          <Analytics data={analytics} />
        </aside>
      </main>

      <AddApplicationModal open={open} onClose={() => setOpen(false)} onSaved={load} />
    </div>
  );
}
