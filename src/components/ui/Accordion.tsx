import * as RA from '@radix-ui/react-accordion'
import type { ReactNode } from 'react'

export interface AccordionEntry {
  id: string
  question: ReactNode
  answer: ReactNode
}

export function Accordion({
  items,
  defaultOpen,
}: {
  items: AccordionEntry[]
  defaultOpen?: string
}) {
  return (
    <RA.Root type="single" collapsible defaultValue={defaultOpen}>
      {items.map((it) => (
        <RA.Item
          key={it.id}
          value={it.id}
          className="mb-2.5 overflow-hidden rounded-[14px] border border-ln bg-card"
        >
          <RA.Header>
            <RA.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-3.5 px-[22px] py-[18px] text-left font-semibold">
              {it.question}
              <span
                aria-hidden
                className="font-mono text-[22px] font-normal text-ac transition-transform duration-200 group-data-[state=open]:rotate-45"
              >
                +
              </span>
            </RA.Trigger>
          </RA.Header>
          <RA.Content className="px-[22px] pb-5 text-[15px] leading-[1.7] text-mu">
            {it.answer}
          </RA.Content>
        </RA.Item>
      ))}
    </RA.Root>
  )
}
