import type { ComponentProps } from "react";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface HeadingProps extends ComponentProps<HeadingLevel> {
  as?: HeadingLevel;
  variant?: "primary" | "secondary" | "accent";
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl";
}

export function Heading({ 
  as = "h2", 
  variant = "primary", 
  size = "3xl", 
  className = "", 
  children,
  ...props 
}: HeadingProps) {
  const baseStyles = "font-heading";
  
  const variants = {
    primary: "text-forest-green",
    secondary: "text-sage-green",
    accent: "text-[#2F4F4F]"
  };
  
  const sizes = {
    sm: "text-lg md:text-xl",
    md: "text-xl md:text-2xl",
    lg: "text-2xl md:text-3xl",
    xl: "text-3xl md:text-4xl",
    "2xl": "text-4xl md:text-5xl",
    "3xl": "text-5xl md:text-6xl",
    "4xl": "text-6xl md:text-7xl",
    "5xl": "text-7xl md:text-8xl",
    "6xl": "text-8xl md:text-9xl"
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Element = as as any;

  return (
    <Element className={classes} {...props}>
      {children}
    </Element>
  );
}
