import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap  rounded-md text-sm font-medium transition-all disabled:text-sm disabled:leading-sm disabled:text-textTertiary disabled:pointer-events-none disabled:border disabled:border-textSecondary disabled:bg-background-disabled shrink-0  outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
  {
    variants: {
      variant: {
        default:
          "bg-button text-white px-[15px] min-h-[40px] font-sf w-full cursor-pointer shadow-[ 0_2px_0_0_rgba(5, 145, 255, 0.1)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Button({
  className,
  variant,
  isLoading,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    isLoading?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, className }))}
      {...props}
    >
      {isLoading && <Spinner />}
      {children}
    </Comp>
  );
}

export { Button, buttonVariants };
