import { useEffect, useState } from 'react';
import Arsenal from './components/Arsenal';
import ClickPing from './components/ClickPing';
import ContactFooter from './components/ContactFooter';
import HeroHud from './components/HeroHud';
import Navbar from './components/Navbar';
import ProjectGrid from './components/ProjectGrid';
import TerminalModal from './components/TerminalModal';

export default function App() {
  const [terminal, setTerminal] = useState(false);
  const openTerminal = () => setTerminal(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey && e.key.toLowerCase() === 'k') || e.key === '~') {
        e.preventDefault();
        setTerminal(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="font-sans text-slate-50">
      <Navbar onTerminal={openTerminal} />
      <main className="mx-auto max-w-5xl px-4">
        <HeroHud onTerminal={openTerminal} />
        <ProjectGrid />
        <Arsenal />
        <ContactFooter />
      </main>
      <TerminalModal open={terminal} onClose={() => setTerminal(false)} />
      <ClickPing />
    </div>
  );
}