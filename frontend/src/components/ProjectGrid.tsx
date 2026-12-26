import { ExternalLink, FileText } from 'lucide-react';
import { useState } from 'react';
import { Category, Project, projects } from '../data/portfolioData';
import WriteupModal from './WriteupModal';

const filters: ('All' | Category)[] = ['All', 'Forensics', 'Offensive / CTF', 'Full-Stack Tools'];
const statusColor = { LIVE: 'text-emerald-400', LAB: 'text-cyber', COURSEWORK: 'text-violet-400', PROJECT: 'text-amber-400' };

export default function ProjectGrid() {
  const [filter, setFilter] = useState<'All' | Category>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-14">
      <h2 className="mb-5 text-3xl">Projects and labs</h2>
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)} className="btn aria-pressed:border-cyber aria-pressed:bg-cyber/10 aria-pressed:text-cyber">{f}</button>)}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.filter((p) => filter === 'All' || p.category === filter).map((p) => (
          <article key={p.title} className="glass flex flex-col p-5 hover:-translate-y-1">
            <p className="flex justify-between font-mono text-xs"><span className="text-slate-400">{p.category}</span><span className={statusColor[p.status]}>{p.status}</span></p>
            <h3 className="mt-4 text-xl">{p.title}</h3>
            <p className="mt-2 grow text-sm text-slate-400">{p.summary}</p>
            <div className="my-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            <div className="flex gap-4 font-mono text-xs text-cyber">
              <button type="button" onClick={() => setSelected(p)} className="flex cursor-pointer items-center gap-1"><FileText size={14} />Read writeup</button>
              {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1"><ExternalLink size={14} />Live demo</a>}
              {p.source && <a href={p.source} target="_blank" rel="noopener noreferrer">Source code</a>}
            </div>
          </article>
        ))}
      </div>
      {selected && <WriteupModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
