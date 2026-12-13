export function Divider({ className = "" }: { className?: string }) {
  return <div className={`divider ${className}`.trim()} aria-hidden="true" />;
}
