import GlassCard from './GlassCard';

export default function TestimonialCard({ name, role, quote }) {
  return (
    <GlassCard className="h-full">
      <p className="text-sm leading-7 text-slate-300">“{quote}”</p>
      <div className="mt-6">
        <p className="font-semibold text-white">{name}</p>
        <p className="text-sm text-slate-500">{role}</p>
      </div>
    </GlassCard>
  );
}
