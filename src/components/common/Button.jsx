import React from "react";

export function Button({ children, variant = "primary", className = "", ...props }) {
  const base = "inline-flex items-center justify-center font-semibold transition rounded-full";

  const variants = {
    primary: "bg-primary text-white hover:scale-105 px-8 py-4",
    outline: "border border-primary text-primary hover:bg-primary hover:text-white px-8 py-4",
    secondary: "bg-white text-primary hover:bg-gray-100 px-8 py-4",
    ghost: "bg-transparent text-primary hover:text-white px-8 py-4",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
