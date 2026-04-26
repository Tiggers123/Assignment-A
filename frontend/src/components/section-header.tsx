type SectionHeaderProps = {
  kicker: string;
  title: string;
  description?: string;
  titleClassName?: string;
  titleStyle?: React.CSSProperties;
  actions?: React.ReactNode;
};

export function SectionHeader({
  kicker,
  title,
  description,
  titleClassName = "section-title",
  titleStyle,
  actions,
}: SectionHeaderProps) {
  if (actions) {
    return (
      <div className="inline-actions">
        <div>
          <div className="section-kicker">{kicker}</div>
          <h1 className={titleClassName} style={titleStyle}>
            {title}
          </h1>
          {description ? <div className="muted">{description}</div> : null}
        </div>
        {actions}
      </div>
    );
  }

  return (
    <div>
      <div className="section-kicker">{kicker}</div>
      <h1 className={titleClassName} style={titleStyle}>
        {title}
      </h1>
      {description ? <div className="muted">{description}</div> : null}
    </div>
  );
}
