/** Field with a small icon + uppercase label (used by the hero bar and the contact form). */
export default function IconField({ id, label, icon: Icon, error, optional, className = "", children }) {
  return (
    <div className={`text-left ${className}`}>
      <label htmlFor={id} className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
        <Icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> {label}
        {optional ? <span className="font-medium normal-case tracking-normal text-slate-400">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** id / name / aria wiring for an input inside IconField. */
export const a11y = (name, errors, id) => ({
  id,
  name,
  "aria-invalid": errors[name] ? "true" : undefined,
  "aria-describedby": errors[name] ? `${id}-error` : undefined,
});
