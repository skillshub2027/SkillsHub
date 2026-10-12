export default function Loading() {
  return (
    <div className="on-dark surface-night flex min-h-[70vh] items-center justify-center" role="status" aria-live="polite">
      <span aria-hidden className="relative flex size-6">
        <span className="ping-soft absolute inset-0 rounded-full bg-azure-bright" />
        <span className="relative size-6 rounded-full border-[3px] border-azure-bright" />
      </span>
      <span className="sr-only">Loading</span>
    </div>
  );
}
