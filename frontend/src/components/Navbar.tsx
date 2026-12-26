import { Terminal } from 'lucide-react';

const links = [['projects', 'Projects'], ['arsenal', 'Arsenal'], ['contact', 'Contact']];

export default function Navbar({ onTerminal }: { onTerminal: () => void }) {
  return (
    <nav className="glass sticky top-3 z-10 mx-3 flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:mx-auto md:max-w-5xl">
      <a href="#top" className="flex items-center gap-2 font-mono text-sm"><span className="size-2 animate-pulse rounded-full bg-emerald-500" />// POG_PORTFOLIO</a>
      <div className="order-last flex w-full gap-5 text-sm text-slate-400 sm:order-none sm:w-auto">
        {links.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-cyber">{label}</a>)}
      </div>
      <button type="button" onClick={onTerminal} className="btn"><Terminal size={16} />Ctrl+K</button>
    </nav>
  );
}
