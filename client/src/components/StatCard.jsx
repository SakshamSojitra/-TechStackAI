import GlassCard from './GlassCard';

export default function StatCard({ label, value, delta }) {
  return (
    <GlassCard className="flex items-center justify-between gap-4 p-5">
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="mt-2 text-2xl font-bold text-white">{value}</p>
      </div>
      <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">{delta}</span>
    </GlassCard>
  );
}
