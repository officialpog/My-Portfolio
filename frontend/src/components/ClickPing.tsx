import { useEffect, useState } from 'react';

interface Ping {
  id: number;
  x: number;
  y: number;
  message: string;
}

const MESSAGES = [
  '⚠ Think before you click',
  '⚠ That link could have been phishing',
  'TIP: Turn on two-factor authentication',
  'TIP: Never reuse passwords',
  'TIP: Update now, not later',
  'Trust, but verify the hash',
  'Zero trust: not even this click',
  'No system is 100% secure',
  'Lock your screen when you step away',
  'Logs remember everything',
];

const IGNORED = 'a, button, input, dialog, nav, article, aside, .glass';
const DURATION_MS = 2200;
const LABEL_SPACE_PX = 320;

const randomMessage = (previous?: string) => {
  const choices = MESSAGES.filter((message) => message !== previous);
  return choices[Math.floor(Math.random() * choices.length)];
};

export default function ClickPing() {
  const [ping, setPing] = useState<Ping | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest(IGNORED)) return;
      setPing((previous) => ({
        id: Date.now(),
        x: event.clientX,
        y: event.clientY,
        message: randomMessage(previous?.message),
      }));
    };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (!ping) return;
    const timer = setTimeout(() => setPing(null), DURATION_MS);
    return () => clearTimeout(timer);
  }, [ping]);

  if (!ping) return null;

  const labelSide = ping.x > window.innerWidth - LABEL_SPACE_PX ? 'right-4' : 'left-4';

  return (
    <div key={ping.id} aria-hidden="true" className="pointer-events-none fixed z-50" style={{ left: ping.x, top: ping.y }}>
      <span className="absolute -left-6 -top-6 size-12 animate-ping rounded-full border-2 border-cyber [animation-iteration-count:1]" />
      <span className="absolute -left-1 -top-1 size-2 rounded-full bg-cyber" />
      <span className={`absolute top-3 ${labelSide} rounded border border-cyber/40 bg-slate-950/90 px-3 py-1 font-mono text-xs whitespace-nowrap text-cyber`}>
        {ping.message}
      </span>
    </div>
  );
}
