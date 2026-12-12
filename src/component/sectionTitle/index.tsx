type Props =
  | { script: string; eyebrow?: never; title?: never }
  | { eyebrow: string; title: string; script?: never }

/**
 * Two heading styles used across the invitation:
 * - script: large calligraphic English word ("Our Day", "Gallery")
 * - eyebrow + title: small-caps English label over a Korean title with a hairline
 */
export const SectionTitle = (props: Props) => {
  if (props.script) {
    return <h2 className="section-title script">{props.script}</h2>
  }
  return (
    <div className="section-title labeled">
      <div className="eyebrow">{props.eyebrow}</div>
      <h2 className="title">{props.title}</h2>
      <hr className="hairline" />
    </div>
  )
}
