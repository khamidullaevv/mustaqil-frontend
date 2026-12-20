import * as React from "react";
import { cn } from "@/lib/utils";

function Section({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="section"
      className={cn(
        "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24",
        className
      )}
      {...props}
    />
  );
}

export { Section };