export interface TimelineEntry {
  date: string
  title: string
  role: string
  text: string
}

export function TimelineItem({ date, title, role, text }: TimelineEntry) {
  return (
    <li className="relative pb-7 pl-7 before:absolute before:-left-[7px] before:top-[5px] before:h-3 before:w-3 before:rounded-full before:bg-ac before:shadow-[0_0_14px_var(--ac)] before:content-['']">
      <small className="font-mono text-xs text-mu">{date}</small>
      <h4 className="my-1 text-[19px] font-bold">{title}</h4>
      <div className="font-mono text-[12.5px] text-ac">{role}</div>
      <p className="mt-1.5 text-[14.8px] leading-[1.6] text-mu">{text}</p>
    </li>
  )
}
