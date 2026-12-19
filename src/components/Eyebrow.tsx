/** Section label with the template's thin brand rule(s). */
export default function Eyebrow({
  children,
  centered = false,
  className = "",
}: {
  children: React.ReactNode;
  centered?: boolean;
  className?: string;
}) {
  return (
    <span className={`eyebrow reveal ${centered ? "justify-center" : ""} ${className}`}>
      <span className="h-px w-8 bg-brand-400" />
      {children}
      {centered && <span className="h-px w-8 bg-brand-400" />}
    </span>
  );
}
