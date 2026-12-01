import type { ButtonHTMLAttributes, ReactNode } from "react";

type SelectProps = {
  children: ReactNode;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  value?: string;
};

export function Select({ children }: SelectProps) {
  return <>{children}</>;
}

export function SelectTrigger(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} />;
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  return <span>{placeholder}</span>;
}

export function SelectContent({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

export function SelectItem({ value, children }: { value: string; children: ReactNode }) {
  return <div data-value={value}>{children}</div>;
}