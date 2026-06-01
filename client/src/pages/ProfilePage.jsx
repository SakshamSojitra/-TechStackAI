import GlassCard from '../components/GlassCard';
import TextField from '../components/TextField';
import Button from '../components/Button';

export default function ProfilePage() {
  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Profile</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">Manage your account</h1>
        </div>

        <GlassCard className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/5 p-8 text-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-accent/15 text-4xl font-bold text-accent ring-1 ring-accent/25">
              TA
            </div>
            <Button variant="secondary" className="mt-6">Change Photo</Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Full name" defaultValue="TechStack User" />
            <TextField label="Email" defaultValue="user@techstack.ai" />
            <TextField label="Subscription" defaultValue="Premium" />
            <TextField label="Member since" defaultValue="June 2026" />
            <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
              <Button>Save Changes</Button>
              <Button variant="secondary">Change Password</Button>
              <Button variant="ghost" className="text-red-300 hover:text-red-200">Delete Account</Button>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
