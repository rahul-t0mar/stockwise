"use client";

import { useState, useTransition } from "react";
import { Pencil } from "lucide-react";
import { toast } from "sonner";
import { deleteItem, updateItem } from "@/app/actions/items";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Item } from "./InventoryTable";

export function EditItem({ item }: { item: Item }) {
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  function run(action: () => Promise<{ error: string | null }>, success: string) {
    startTransition(async () => {
      const { error } = await action();
      if (error) {
        toast.error(error);
        return;
      }
      toast.success(success);
      setOpen(false);
    });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setConfirming(false);
      }}>
      <DialogTrigger
        render={<Button variant="ghost" size="icon" aria-label={`Edit ${item.name}`} />}>
        <Pencil />
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit {item.name}</DialogTitle>
          <DialogDescription>Current stock: {item.quantity}</DialogDescription>
        </DialogHeader>

        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            run(() => updateItem(item.id, formData), "Item updated");
          }}>
          <Label htmlFor="edit-name">Name</Label>
          <Input id="edit-name" name="name" defaultValue={item.name} required pattern=".*\S.*" />

          <Label htmlFor="edit-type">Type</Label>
          <Input id="edit-type" name="type" defaultValue={item.type} required pattern=".*\S.*" />

          <Label htmlFor="edit-change">Add or remove stock (use - to remove)</Label>
          <Input id="edit-change" name="change" type="number" step="1" min={-item.quantity} defaultValue={0} required />

          <DialogFooter>
            <Button
              type="button"
              variant="destructive"
              disabled={pending}
              onClick={() =>
                confirming
                  ? run(() => deleteItem(item.id), "Item deleted")
                  : setConfirming(true)
              }>
              {confirming ? "Confirm delete" : "Delete"}
            </Button>
            <Button type="submit" disabled={pending}>
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}