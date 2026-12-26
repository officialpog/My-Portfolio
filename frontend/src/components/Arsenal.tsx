import { Code2, Network, ShieldCheck } from 'lucide-react';
import { arsenal } from '../data/portfolioData';

const icons = [Network, ShieldCheck, Code2];

export default function Arsenal() {
  return (
    <section id="arsenal" className="py-14">
      <h2 className="mb-6 text-3xl">Technical arsenal</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {arsenal.map((group, i) => {
          const Icon = icons[i];
          return (
            <div key={group.title} className="glass p-5">
              <h3 className="mb-4 flex items-center gap-2 text-lg"><Icon size={20} className="text-cyber" />{group.title}</h3>
              <div className="flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="chip">{item}</span>)}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
