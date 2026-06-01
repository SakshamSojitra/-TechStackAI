import { forwardRef } from 'react';

const TextField = forwardRef(function TextField({ label, hint, className = '', ...props }, ref) {
  return (
    <label className="block">
      {label && <span className="label-text">{label}</span>}
      <input ref={ref} className={`input-field ${className}`} {...props} />
      {hint && <span className="mt-2 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
});

export default TextField;
