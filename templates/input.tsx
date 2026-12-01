import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SearchInput() {
  const id = useId();

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>Search</Label>
      <Input id={id} type="search" />
    </div>
  );
}