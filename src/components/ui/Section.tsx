import type { ComponentProps } from "react";

interface SectionProps extends ComponentProps<"section"> {
  id?: string;
  variant?: "default" | "ivory" | "sand" | "forest-green" | "sage-green";
  padding?: "default" | "compact" | "expanded";
  animate?: boolean;
}

export function Section({ 
  id,
  variant = "default", 
  padding = "default", 
  animate = false,
  className = "", 
  children,
  ...props 
}: SectionProps) {
  const baseStyles = "w-full";
  
  const variants = {
    default: "bg-white",
    ivory: "bg-ivory",
    sand: "bg-[#F9F6F2]",
    "forest-green": "bg-forest-green text-white",
    "sage-green": "bg-sage-green text-white"
  };
  
  const paddings = {
    compact: "py-12 px-6",
    default: "py-20 px-6 md:px-8 lg:px-12",
    expanded: "py-28 px-6 md:px-8 lg:px-16"
  };

  const animationClass = animate ? "animate-slide-up opacity-0" : "";

  const classes = `${baseStyles} ${variants[variant]} ${paddings[padding]} ${animationClass} ${className}`;

  return (
    <section id={id} className={classes} {...props}>
      {children}
    </section>
  );
}
