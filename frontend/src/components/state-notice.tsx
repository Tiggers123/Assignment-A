type StateNoticeProps = {
  children: React.ReactNode;
  tone?: "default" | "error" | "empty";
  className?: string;
};

export function StateNotice({
  children,
  tone = "default",
  className = "",
}: StateNoticeProps) {
  const baseClass =
    tone === "error"
      ? "error-box"
      : tone === "empty"
        ? "empty-state"
        : "panel";

  return <div className={`${baseClass} ${className}`.trim()}>{children}</div>;
}
