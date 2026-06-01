import { forwardRef } from 'react';
import clsx from 'clsx';

const Button = forwardRef(function Button(
  { className, variant = 'primary', children, type = 'button', ...props },
  ref
) {
  const styles = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost:
      'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white',
  };

  return (
    <button ref={ref} type={type} className={clsx(styles[variant], className)} {...props}>
      {children}
    </button>
  );
});

export default Button;
