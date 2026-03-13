import { ReactNode } from "react";

interface SectionWrapperProps {
  id?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

export default function SectionWrapper({
  id,
  children,
  className = "",
  innerClassName = "",
}: SectionWrapperProps) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <div className={`max-w-6xl mx-auto px-6 ${innerClassName}`}>
        {children}
      </div>
    </section>
  );
}
