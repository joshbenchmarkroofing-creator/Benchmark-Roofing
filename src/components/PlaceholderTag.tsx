import clsx from "clsx";

/** Visible marker for business details that still need to be filled in. */
export function PlaceholderTag({ className, label = "Add your details" }: { className?: string; label?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full border border-dashed border-copper/60 bg-copper-soft px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-copper-dark",
        className,
      )}
      title="Placeholder: edit src/config/site.ts"
    >
      {label}
    </span>
  );
}
