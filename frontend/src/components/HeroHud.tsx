import { ArrowDown, Terminal } from 'lucide-react';
import { profile } from '../data/portfolioData';

const cardGroups = [
  { label: 'FOCUS', items: profile.focus },
  { label: 'PLATFORMS', items: profile.platforms },
];

function ScannerPortrait() {
  return (
    <div tabIndex={0} className="group relative mx-auto size-60 rounded-full">
      <div className="absolute inset-0 animate-spin rounded-full border-2 border-dashed border-cyber/60 [animation-duration:24s]" />
      <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-violet-cyber border-b-cyber animate-spin [animation-direction:reverse] [animation-duration:8s]" />

      <div className="absolute inset-4 overflow-hidden rounded-full shadow-[0_0_35px_rgba(0,240,255,0.3)]">
        <img
          src="POG.jpeg"
          alt={profile.name}
          className="size-full object-cover grayscale contrast-125 transition duration-500 group-hover:scale-105 group-hover:grayscale-0 group-focus:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cyber to-violet-cyber opacity-60 mix-blend-color transition duration-500 group-hover:opacity-0 group-focus:opacity-0" />
      </div>

      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-emerald-500/50 bg-slate-950 px-3 py-1 font-mono text-xs whitespace-nowrap text-emerald-400">
        @{profile.handle}
      </span>
    </div>
  );
}

export default function HeroHud({ onTerminal }: { onTerminal: () => void }) {
  return (
    <header id="top" className="grid items-center gap-12 py-20 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <p className="mb-5 font-mono text-xs text-emerald-400">
          STATUS: OPEN TO INTERNSHIPS AND JUNIOR ROLES
        </p>
        <h1 className="text-5xl leading-none sm:text-7xl">
          Robert Emanuel
          <span className="block bg-gradient-to-r from-cyber to-violet-cyber bg-clip-text text-3xl text-transparent sm:text-4xl">
            Investigate. Test. Build.
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-400">{profile.bio}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn border-cyber bg-cyber font-semibold text-slate-950">
            <ArrowDown size={16} />
            Explore operations
          </a>
          <button type="button" onClick={onTerminal} className="btn">
            <Terminal size={16} />
            Open terminal
          </button>
        </div>
      </div>

      <aside className="glass p-6">
        <ScannerPortrait />
        <p className="mt-4 text-center font-mono text-sm text-slate-400">
          Dodoma, TZ · Class of 2028
        </p>
        {cardGroups.map((group) => (
          <div key={group.label} className="mt-5">
            <p className="mb-2 font-mono text-xs text-cyber">{group.label}</p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </aside>
    </header>
  );
}