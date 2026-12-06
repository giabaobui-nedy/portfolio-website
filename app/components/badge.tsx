export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded border border-stone-200 dark:border-stone-800 bg-stone-100/60 dark:bg-stone-900/60 px-1.5 py-0.5 font-mono text-xs sm:text-[11px] leading-tight text-stone-700 dark:text-stone-300">
      {children}
    </span>
  )
}
