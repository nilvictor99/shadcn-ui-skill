import type { HTMLAttributes, LabelHTMLAttributes, ReactNode } from "react";
import {
  Controller,
  FormProvider,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
  type UseFormReturn,
} from "react-hook-form";

export function Form<TFieldValues extends FieldValues>({
  children,
  ...methods
}: UseFormReturn<TFieldValues> & { children: ReactNode }) {
  return <FormProvider {...methods}>{children}</FormProvider>;
}

export function FormField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>(props: ControllerProps<TFieldValues, TName>) {
  return <Controller {...props} />;
}

export function FormItem(props: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} />;
}

export function FormLabel(props: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label {...props} />;
}

export function FormControl({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function FormMessage(props: HTMLAttributes<HTMLParagraphElement>) {
  return <p {...props} />;
}