import type { InputHTMLAttributes } from "react";
import { get, useFormContext, type FieldError } from "react-hook-form";
import { Input } from "../input/Input";
import { cn } from "../utils";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label?: string;
  wrapperClassName?: string;
};

export function TextField({ name, label, wrapperClassName, ...inputProps }: TextFieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const error = get(errors, name) as FieldError | undefined;

  return (
    <label className={cn("flex flex-col gap-1", wrapperClassName)}>
      {label && <span className="text-sm text-muted">{label}</span>}
      <Input {...inputProps} {...register(name)} aria-invalid={!!error} />
      {error?.message && <span className="text-sm text-danger">{error.message}</span>}
    </label>
  );
}
