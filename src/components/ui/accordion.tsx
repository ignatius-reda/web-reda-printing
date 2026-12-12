import { Accordion as Primitive } from "@base-ui/react/accordion";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { cn } from "@/lib/utils";

const Accordion = Primitive.Root;
const AccordionItem = Primitive.Item;

function AccordionTrigger({ children, className, ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Header>
      <Primitive.Trigger
        className={cn("group flex min-h-11 w-full items-center justify-between gap-5 py-5 text-left font-sans text-base font-semibold tracking-normal", className)}
        {...props}
      >
        {children}
        <span className="relative shrink-0 text-brand-secondary transition-[transform] duration-160 ease-press-out group-aria-expanded:[transform:rotate(180deg)]">
          <PlusIcon aria-hidden="true" className="group-aria-expanded:invisible" size={20} />
          <MinusIcon aria-hidden="true" className="absolute inset-0 hidden group-aria-expanded:block" size={20} />
        </span>
      </Primitive.Trigger>
    </Primitive.Header>
  );
}

function AccordionContent({ className, ...props }: Primitive.Panel.Props) {
  return (
    <Primitive.Panel
      className={cn(
        "pb-5 text-ink-secondary transition-[opacity,clip-path] duration-200 ease-press-out [clip-path:inset(0)] data-starting-style:opacity-0 data-starting-style:[clip-path:inset(0_0_100%_0)] data-ending-style:opacity-0 data-ending-style:[clip-path:inset(0_0_100%_0)]",
        className,
      )}
      {...props}
    />
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
