import GlassCard from './GlassCard';

export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <GlassCard className="h-full transition duration-300 hover:-translate-y-1 hover:border-accent/30">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/25">
        <Icon className="text-xl" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
    </GlassCard>
  );
}
