import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import GlassCard from './GlassCard';

export default function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <GlassCard className="cursor-pointer" onClick={() => setOpen((current) => !current)}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-white">{question}</h3>
        <FiChevronDown className={`transition ${open ? 'rotate-180 text-accent' : 'text-slate-400'}`} />
      </div>
      {open && <p className="mt-4 text-sm leading-7 text-slate-400">{answer}</p>}
    </GlassCard>
  );
}
