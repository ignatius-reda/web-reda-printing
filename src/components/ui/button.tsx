import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "press-button inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-sm border text-center text-ui font-semibold disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-brand-primary-hover",
        outline: "border-ink-muted bg-background text-foreground hover:border-brand-secondary hover:bg-brand-secondary-soft",
        ghost: "border-transparent text-foreground hover:bg-paper-warm",
      },
      size: {
        default: "px-4 py-2.5",
        lg: "min-h-12 px-5 py-3",
        icon: "size-11",
        spec: "px-3 py-2 font-mono text-sm font-medium tabular-nums",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({ className, variant, size, ...props }: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return <ButtonPrimitive data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
