import type { ComponentProps } from "react";

interface ContainerProps extends ComponentProps<"div"> {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl";
}

export function Container({ 
  maxWidth = "2xl", 
  className = "", 
  children,
  ...props 
}: ContainerProps) {
  const baseStyles = "w-full mx-auto px-6";
  
  const maxWidths = {
    sm: "max-w-3xl",
    md: "max-w-4xl",
    lg: "max-w-5xl",
    xl: "max-w-6xl",
    "2xl": "max-w-[1200px]"
  };

  const classes = `${baseStyles} ${maxWidths[maxWidth]} ${className}`;

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}
