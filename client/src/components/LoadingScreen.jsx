export default function LoadingScreen() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="glass-panel rounded-3xl px-8 py-6 text-center">
        <div className="mx-auto mb-4 h-12 w-12 rounded-full border-2 border-accent border-t-transparent animate-spin" />
        <p className="text-sm text-slate-300">Preparing your AI workspace...</p>
      </div>
    </div>
  );
}
