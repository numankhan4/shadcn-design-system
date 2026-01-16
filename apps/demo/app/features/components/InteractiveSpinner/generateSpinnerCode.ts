export function generateSpinnerCode({ className, label }: { className?: string; label?: string }) {
  return label
    ? `
<div className="flex items-center gap-2">
  <Spinner${className ? ` className="${className}"` : ''} />
  <span>${label}</span>
</div>
`.trim()
    : `<Spinner${className ? ` className="${className}"` : ''} />`;
}