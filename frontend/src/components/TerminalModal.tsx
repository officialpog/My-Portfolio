import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { arsenal, profile, projects, socials } from '../data/portfolioData';

const commands: Record<string, () => string> = {
  help: () => 'help, whoami, projects, skills, socials, clear, exit',
  whoami: () => `${profile.name}: ${profile.bio}`,
  projects: () => projects.map((p) => `[${p.status}] ${p.title}`).join('\n'),
  skills: () => arsenal.map((g) => `${g.title}: ${g.items.join(', ')}`).join('\n'),
  socials: () => socials.map((s) => `${s.label}: ${s.url}`).join('\n'),
};

export default function TerminalModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<string[]>(['Type "help" to start.']);
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
    if (!open) ref.current?.close();
  }, [open]);

  function run(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    const next = [...history, command];
    setHistory(next);
    setCursor(next.length);
    setInput('');
    if (command === 'clear') return setLines([]);
    if (command === 'exit') return onClose();
    setLines((old) => [...old, `$ ${command}`, Object.hasOwn(commands, command) ? commands[command]() : `command not found: ${command}`]);
  }

  function recall(event: KeyboardEvent) {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const next = Math.max(0, Math.min(history.length, cursor + (event.key === 'ArrowUp' ? -1 : 1)));
    setCursor(next);
    setInput(history[next] ?? '');
  }

  const submit = (event: FormEvent) => { event.preventDefault(); run(input); };

  return (
    <dialog ref={ref} onClose={onClose} aria-label="Terminal" className="w-[min(40rem,94vw)] rounded-xl border border-cyber/40 p-4 font-mono text-sm">
      <div aria-live="polite" className="flex h-72 flex-col-reverse overflow-y-auto"><pre className="whitespace-pre-wrap break-words">{lines.join('\n')}</pre></div>
      <form onSubmit={submit} className="my-3 flex gap-2 text-cyber">
        <span>$</span>
        <input autoFocus value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={recall} aria-label="Command" autoCapitalize="off" className="w-full bg-transparent outline-none" />
      </form>
      <div className="flex flex-wrap gap-2">{[...Object.keys(commands), 'clear', 'exit'].map((c) => <button key={c} type="button" onClick={() => run(c)} className="chip cursor-pointer">{c}</button>)}</div>
    </dialog>
  );
}
