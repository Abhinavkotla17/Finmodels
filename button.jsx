function joinClasses(...values) {
  return values.filter(Boolean).join(" ");
}

export function Button({ className = "", variant = "solid", type = "button", ...props }) {
  return (
    <button
      type={type}
      className={joinClasses(
        "ui-button",
        variant === "outline" ? "ui-button--outline" : "ui-button--solid",
        className
      )}
      {...props}
    />
  );
}
