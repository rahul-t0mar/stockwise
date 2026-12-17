"use client";

import { useState, useTransition } from "react";
import { Pencil } from "lucide-react";
import { toast } from "sonner";
import { updateOrderStatus } from "@/app/actions/orders";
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
import { Label } from "@/components/ui/label";

const nextStatus: Record<string, string[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED", "CANCELLED"],
};

export function EditOrder({ id, status }: { id: number; status: string }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const [pending, startTransition] = useTransition();
  const options = nextStatus[status] ?? [];

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        setSelected("");
      }}>
      <DialogTrigger
        render={<Button variant="ghost" size="icon" aria-label={`Edit order ${id}`} />}
        disabled={options.length === 0}>
        <Pencil />
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit order #{id}</DialogTitle>
          <DialogDescription>Current status: {status}</DialogDescription>
        </DialogHeader>

        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            startTransition(async () => {
              const { error } = await updateOrderStatus(id, selected);
              if (error) {
                toast.error(error);
                return;
              }
              toast.success("Status updated");
              setSelected("");
              setOpen(false);
            });
          }}>
          <Label htmlFor={`status-${id}`}>New status</Label>
          <select
            id={`status-${id}`}
            value={selected}
            required
            onChange={(e) => setSelected(e.target.value)}
            className="h-9 w-full rounded-md border border-input bg-popover px-3 text-sm">
            <option value="">Select a status</option>
            {options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>

          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              Cancel
            </DialogClose>
            <Button type="submit" disabled={pending}>
              {pending ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}