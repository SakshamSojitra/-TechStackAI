import clsx from 'clsx';

export default function GlassCard({ className = '', children, ...props }) {
  return (
    <div className={clsx('glass-panel rounded-3xl p-6', className)} {...props}>
      {children}
    </div>
  );
}
