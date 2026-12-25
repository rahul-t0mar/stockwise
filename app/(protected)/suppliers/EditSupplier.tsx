"use client";

import { useState, useTransition } from "react";
import { Pencil } from "lucide-react";
import { toast } from "sonner";
import { updateSupplier } from "@/app/actions/suppliers";
import { Button } from "@/components/ui/button";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function EditSupplier({ id, name }: { id: number; name: string }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(name);
  const [pending, startTransition] = useTransition();

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setValue(name);
      }}>
      <DialogTrigger
        render={
          <Button variant="ghost" size="icon" aria-label={`Edit ${name}`} />
        }>
        <Pencil />
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit supplier</DialogTitle>
          <DialogDescription>Current name: {name}</DialogDescription>
        </DialogHeader>

        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            startTransition(async () => {
              const { error } = await updateSupplier(id, value);
              if (error) {
                toast.error(error);
                return;
              }
              toast.success("Supplier updated");
              setOpen(false);
            });
          }}>
          <Label htmlFor={`supplier-${id}`}>Supplier name</Label>
          <Input
            id={`supplier-${id}`}
            value={value}
            required
            onChange={(e) => setValue(e.target.value)}
          />

          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              Cancel
            </DialogClose>
            <Button
              type="submit"
              disabled={pending || value.trim() === name}>
              {pending ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}