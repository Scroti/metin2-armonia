export function AncientDivider({ label }: { label?: string }) {
  return (
    <div className="divider-ancient px-4">
      <span className="diamond" aria-hidden />
      {label && (
        <span className="section-heading shrink-0 text-[10px] md:text-xs">
          {label}
        </span>
      )}
      <span className="diamond" aria-hidden />
    </div>
  );
}
