import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { profile, socials } from '../data/portfolioData';

export default function ContactFooter() {
  const [status, setStatus] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Copied!');
    } catch {
      setStatus('Copy failed. Select the address instead.');
    }
    setTimeout(() => setStatus(''), 2500);
  }

  return (
    <footer id="contact" className="py-14">
      <div className="glass p-8 text-center">
        <h2 className="text-3xl">Get in touch</h2>
        <p className="mt-3 break-all font-mono text-cyber">{profile.email}</p>
        <button type="button" onClick={copy} className="btn mt-4">{status === 'Copied!' ? <Check size={16} /> : <Copy size={16} />}Copy email</button>
        <p role="status" className="mt-2 h-6 text-sm text-emerald-400">{status}</p>
        <div className="flex justify-center gap-5 text-sm">{socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-cyber">{s.label}</a>)}</div>
      </div>
      <p className="mt-6 text-center font-mono text-xs text-slate-500">© 2026 {profile.name} · <a href=".well-known/security.txt">security.txt</a></p>
    </footer>
  );
}
