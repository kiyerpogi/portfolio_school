import type { TimelineEntry } from "../../data/portfolio"

export function TimelineItem({ date, title, text, badge }: TimelineEntry) {
  return (
    <div className="timeline-item">
      <i />
      <time>{date}</time>
      <h4>{title}</h4>
      <p>{text}</p>
      {badge && <span>{badge}</span>}
    </div>
  )
}