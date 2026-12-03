import type { ReactNode } from "react"

interface SectionHeadingProps {
  eyebrow: string
  children: ReactNode
  as?: "h1" | "h2"
  className?: string
}

export function SectionHeading({
  eyebrow,
  children,
  as: Tag = "h2",
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="eyebrow">
        <span /> {eyebrow}
      </p>
      <Tag>{children}</Tag>
    </div>
  )
}