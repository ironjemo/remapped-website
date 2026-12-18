import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
  [key: string]: unknown;
}

export function Button({ 
  variant = "primary", 
  size = "md", 
  className = "", 
  children,
  href,
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-forest-green text-white hover:bg-[#365959] hover:shadow-lg",
    secondary: "bg-sage-green text-white hover:bg-[#a0b495] hover:shadow-lg",
    outline: "border-2 border-forest-green text-forest-green hover:bg-forest-green hover:text-white hover:border-forest-green"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
