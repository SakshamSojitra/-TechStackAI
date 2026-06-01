import GlassCard from '../components/GlassCard';
import StatCard from '../components/StatCard';
import Button from '../components/Button';

const rows = [
  ['Total Users', '24,382'],
  ['Premium Users', '9,814'],
  ['Revenue', '$182,440'],
  ['Active Chats', '58,210'],
];

export default function AdminPage() {
  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Admin Dashboard</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">Platform analytics and operations</h1>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {rows.map(([label, value]) => (
            <StatCard key={label} label={label} value={value} delta="Live" />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <GlassCard>
            <p className="text-lg font-semibold text-white">User management</p>
            <div className="mt-5 space-y-3 text-sm text-slate-300">
              {['Suspend abusive accounts', 'Promote premium plans', 'Export compliance reports', 'Review support tickets'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
                  {item}
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <p className="text-lg font-semibold text-white">Operations</p>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              The admin surface is ready for user moderation, payment review, feature rollouts, and analytics integration.
            </p>
            <Button className="mt-6 w-full">View Reports</Button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
