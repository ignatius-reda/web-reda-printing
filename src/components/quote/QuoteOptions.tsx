import { Checkbox } from "@base-ui/react/checkbox";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { finishingOptions, type Quote } from "@/lib/quote";
import { cn } from "@/lib/utils";
import { errorProps, FieldSet } from "../ui/field";

type ChoiceProps<T extends string | number> = {
  name: "product" | "line" | "file";
  label: string;
  options: readonly { value: T; label: string }[];
  value: T | "";
  onChange: (value: T) => void;
  error?: string;
};

export function QuoteChoices<T extends string | number>({
  name, label, options, value, onChange, error,
}: ChoiceProps<T>) {
  return (
    <FieldSet name={name} label={label} error={error}>
      <RadioGroup
        name={name}
        required
        value={value || null}
        onValueChange={(next) => { if (next !== null) onChange(next); }}
        aria-labelledby={name + "-label"}
        aria-required="true"
        {...errorProps(name, error)}
        className={cn("grid gap-2", name !== "file" && "sm:grid-cols-2")}
      >
        {options.map((option, index) => {
          const id = name + "-" + index;
          return (
            <div key={option.value}>
              <label htmlFor={id} className="sr-only">{option.label}</label>
              <Radio.Root
                id={id}
                nativeButton
                render={<button type="button" />}
                value={option.value}
                className={cn("print-option", name === "line" && "font-mono tabular-nums")}
                {...errorProps(name, error)}
              >
                <span className="grid size-4 shrink-0 place-items-center rounded-full border border-current">
                  <Radio.Indicator className="size-2 rounded-full bg-current" />
                </span>
                {option.label}
              </Radio.Root>
            </div>
          );
        })}
      </RadioGroup>
    </FieldSet>
  );
}

type Finishing = Quote["finishing"];

export function FinishingChoices({ selected, onChange }: {
  selected: Finishing;
  onChange: (value: Finishing) => void;
}) {
  return (
    <FieldSet name="finishing" label="Finishing Tambahan (opsional)">
      <div className="grid gap-2 sm:grid-cols-2">
        {finishingOptions.map((item, index) => {
          const id = "finishing-" + index;
          return (
            <div key={item}>
              <label htmlFor={id} className="sr-only">{item}</label>
              <Checkbox.Root
                id={id}
                nativeButton
                render={<button type="button" />}
                className="print-option"
                checked={selected.includes(item)}
                onCheckedChange={(checked) =>
                  onChange(checked ? [...selected, item] : selected.filter((value) => value !== item))
                }
              >
                <span className="grid size-4 shrink-0 place-items-center rounded-xs border border-current">
                  <Checkbox.Indicator><CheckIcon size={14} aria-hidden="true" /></Checkbox.Indicator>
                </span>
                {item}
              </Checkbox.Root>
            </div>
          );
        })}
      </div>
    </FieldSet>
  );
}
