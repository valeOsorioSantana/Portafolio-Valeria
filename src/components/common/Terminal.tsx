import type { ReactNode } from 'react'

export function Terminal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div
      aria-hidden
      className="overflow-hidden rounded-2xl border border-ln bg-[rgba(14,8,30,.85)] shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)]"
    >
      <div className="flex items-center gap-[7px] bg-white/[.04] px-3.5 py-[11px]">
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-mu">{title}</span>
      </div>
      <pre className="m-0 min-h-[250px] whitespace-pre-wrap p-[18px] font-mono text-[13px] leading-[1.7] text-[#d6ccf0]">
        {children}
      </pre>
    </div>
  )
}
