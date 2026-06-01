import { FiCheck, FiLoader } from 'react-icons/fi';
import GlassCard from './GlassCard';
import Button from './Button';

export default function PricingCard({ title, price, description, features, highlighted = false, onChoose, loading = false }) {
  return (
    <GlassCard className={`flex h-full flex-col ${highlighted ? 'border-accent/40 bg-accent/10' : ''}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{title}</p>
          <div className="mt-3 flex items-end gap-1">
            <span className="text-4xl font-bold text-white">{price}</span>
            {price !== 'Custom' && <span className="pb-1 text-sm text-slate-400">/month</span>}
          </div>
        </div>
        {highlighted && <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">Popular</span>}
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-400">{description}</p>
      <ul className="mt-6 space-y-3 text-sm text-slate-300">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <FiCheck className="mt-1 text-accent" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <Button className="w-full" onClick={onChoose} disabled={loading}>
          {loading ? <FiLoader className="animate-spin" /> : 'Choose Plan'}
        </Button>
      </div>
    </GlassCard>
  );
}
