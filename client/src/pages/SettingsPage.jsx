import GlassCard from '../components/GlassCard';
import Button from '../components/Button';

const options = [
  { label: 'Dark Mode', description: 'Default premium look with low light friendly colors.' },
  { label: 'Light Mode', description: 'Higher contrast theme for brighter environments.' },
  { label: 'Notifications', description: 'Email and in-app notifications for plan and usage updates.' },
  { label: 'Language Selection', description: 'Switch the UI language when multi-language support is enabled.' },
  { label: 'Privacy Settings', description: 'Control saved chat retention and history visibility.' },
  { label: 'Security Settings', description: 'Password resets, device sessions, and login protection.' },
];

export default function SettingsPage() {
  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Settings</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">Personalize the workspace</h1>
        </div>

        <GlassCard className="space-y-4">
          {options.map((option) => (
            <div key={option.label} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
              <div>
                <p className="font-semibold text-white">{option.label}</p>
                <p className="mt-1 text-sm text-slate-400">{option.description}</p>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" className="peer sr-only" defaultChecked={option.label === 'Dark Mode'} />
                <span className="h-7 w-12 rounded-full bg-white/15 transition peer-checked:bg-accent" />
                <span className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white transition peer-checked:translate-x-5" />
              </label>
            </div>
          ))}
        </GlassCard>

        <div className="grid gap-4 md:grid-cols-2">
          <GlassCard>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Language</p>
            <select className="input-field mt-3">
              <option>English</option>
              <option>Spanish</option>
              <option>German</option>
              <option>French</option>
            </select>
          </GlassCard>
          <GlassCard>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Privacy Mode</p>
            <p className="mt-3 text-sm text-slate-400">Controls how aggressively conversation history is retained and surfaced.</p>
            <Button className="mt-4">Update Preferences</Button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
