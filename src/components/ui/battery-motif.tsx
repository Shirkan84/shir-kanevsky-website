export function BatteryMotif({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-hidden="true">
      <span className="relative block h-5 w-11 rounded-[4px] border border-gold/80 p-[3px]">
        <span className="block h-full w-[14%] bg-orange" />
        <span className="absolute -left-[6px] top-1/2 h-2.5 w-[3px] -translate-y-1/2 rounded-sm bg-gold/80" />
      </span>
      <span className="font-serif text-lg font-semibold leading-none text-orange" dir="ltr">2%</span>
    </span>
  );
}
