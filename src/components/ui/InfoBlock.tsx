import { Icon, type IconName } from "../Visuals"

interface InfoBlockProps {
  icon: IconName
  title: string
  items: string[]
  variant?: "list" | "tags"
}

export function InfoBlock({ icon, title, items, variant = "list" }: InfoBlockProps) {
  return (
    <div className="info-block">
      <div className="block-title">
        <Icon name={icon} />
        <h3>{title}</h3>
      </div>
      <div className={variant === "tags" ? "tag-list" : "text-list"}>
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  )
}