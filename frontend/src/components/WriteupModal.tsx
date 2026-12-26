import { X } from 'lucide-react';
import { MouseEvent, useEffect, useRef } from 'react';
import { Project } from '../data/portfolioData';

interface WriteupModalProps {
  project: Project;
  onClose: () => void;
}

export default function WriteupModal({ project, onClose }: WriteupModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={closeOnBackdrop}
      aria-label={project.title}
      className="w-[min(34rem,92vw)] rounded-2xl border border-cyan-400/40 shadow-[0_0_40px_rgba(0,240,255,0.15)] transition duration-200 starting:scale-95 starting:opacity-0"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-cyber">
              {project.category} · {project.status}
            </p>
            <h3 className="mt-2 text-2xl">{project.title}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="btn px-2">
            <X size={16} />
          </button>
        </div>

        <p className="mt-4 text-slate-400">{project.summary}</p>

        <ul className="mt-5 space-y-2 border-l-2 border-cyber/40 pl-4 text-sm">
          {project.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tool) => (
            <span key={tool} className="chip">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </dialog>
  );
}