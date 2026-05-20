import React from "react";

export function Button({
  children,
  className = "",
  variant = "default",
  type = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    default: "bg-stone-950 text-white hover:bg-stone-800",
    outline: "border border-stone-300 bg-white hover:bg-stone-100 text-stone-950",
  };

  return (
    <button
      type={type}
      className={`${base} ${variants[variant] || variants.default} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
