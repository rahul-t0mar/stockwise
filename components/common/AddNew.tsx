"use client";

import { startTransition, useActionState, useState } from "react";
import { Plus } from "lucide-react";
import { addItem, type ItemState } from "@/app/actions/items";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const fields = [
  { name: "name", label: "Name", placeholder: "Enter the name of the item." },
  { name: "type", label: "Type", placeholder: "Type of item." },
  {
    name: "rate",
    label: "Rate",
    placeholder: "Rate of each item.",
    type: "number",
    min: "0.01",
    step: "0.01",
  },
  {
    name: "quantity",
    label: "Number of items",
    placeholder: "Number of items to be added.",
    type: "number",
    min: "0",
    step: "1",
  },
] as const;

export function AddNewItem() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            className="cursor-pointer  hover:bg-chart-2 rounded-xl"
          />
        }>
        <Plus /> Add New Item
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Add New Item</DialogTitle>
          <DialogDescription>
            Add a new item to the inventory.
          </DialogDescription>
        </DialogHeader>
        <AddItemForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function AddItemForm({ onSuccess }: { onSuccess: () => void }) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ItemState, formData: FormData) => {
      const result = await addItem(formData);
      if (result.errors.form) toast.error(result.errors.form);
      if (Object.keys(result.errors).length === 0) onSuccess();
      return result;
    },
    { errors: {} },
  );

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        startTransition(() => formAction(formData));
      }}>
      <FieldGroup>
        {fields.map(({ label, ...input }) => (
          <Field key={input.name}>
            <Label htmlFor={input.name}>{label}</Label>
            <Input
              id={input.name}
              required
              {...input}
              className="focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            {state.errors[input.name] && (
              <p className="text-xs text-destructive">
                {state.errors[input.name]}
              </p>
            )}
          </Field>
        ))}
      </FieldGroup>

      {state.errors.form && (
        <p className="text-sm text-destructive">{state.errors.form}</p>
      )}

      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          Cancel
        </DialogClose>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Save changes"}
        </Button>
      </DialogFooter>
    </form>
  );
}
