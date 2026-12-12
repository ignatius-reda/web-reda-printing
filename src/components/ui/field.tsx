import type { ReactNode } from "react";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/csr/WarningCircle";

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  children: ReactNode;
};

export function FieldGroup({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-7 rounded-md border bg-paper-white p-4 sm:p-7">
      {children}
    </div>
  );
}

function FieldError({ name, error }: Pick<FieldProps, "name" | "error">) {
  return error && (
    <p id={name + "-error"} className="mt-2 flex items-center gap-2 text-sm font-medium text-destructive">
      <WarningCircleIcon aria-hidden="true" className="size-5 shrink-0" />
      {error}
    </p>
  );
}

export function Field({ name, label, error, children }: FieldProps) {
  return (
    <div data-field={name} data-invalid={!!error}>
      <label className="mb-3 block text-ui font-semibold" htmlFor={name}>{label}</label>
      {children}
      <FieldError name={name} error={error} />
    </div>
  );
}

export function FieldSet({ name, label, error, children }: FieldProps) {
  return (
    <fieldset data-field={name} data-invalid={!!error} className="min-w-0">
      <legend id={name + "-label"} className="mb-3 text-ui font-semibold">{label}</legend>
      {children}
      <FieldError name={name} error={error} />
    </fieldset>
  );
}

export function errorProps(name: string, error?: string) {
  return {
    "aria-invalid": !!error,
    "aria-describedby": error ? name + "-error" : undefined,
  };
}
