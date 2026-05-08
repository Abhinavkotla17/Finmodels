function joinClasses(...values) {
  return values.filter(Boolean).join(" ");
}

export function Card({ className = "", ...props }) {
  return <div className={joinClasses("ui-card", className)} {...props} />;
}

export function CardContent({ className = "", ...props }) {
  return <div className={joinClasses("ui-card-content", className)} {...props} />;
}
