"use client";

import { startTransition, useActionState, useState } from "react";
import { Plus } from "lucide-react";
import { addItem, type ItemState } from "@/app/actions/items";
import { addOrder, type OrderState } from "@/app/actions/orders";
import { addSupplier, type SupplierState } from "@/app/actions/suppliers";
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

const inventoryFields = [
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

const orderFields = [
  { name: "name", label: "Name", placeholder: "Enter the name of the item" },
  {
    name: "supplier",
    label: "Supplier",
    placeholder: "Enter the name of the supplier",
  },
  { name: "date", label: "Delivery Date", type: "date" },
  {
    name: "value",
    label: "Total Value",
    placeholder: "Enter the total value of the order",
    type: "number",
    min: "0.01",
    step: "0.01",
  },
  { name: "status", label: "Order Status", placeholder: "Status of the order" },
] as const;
export function AddNewItem() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button className="cursor-pointer  hover:bg-chart-2 rounded-xl" />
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
        {inventoryFields.map(({ label, ...input }) => (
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

export function AddNewOrder() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button className="cursor-pointer  hover:bg-chart-2 rounded-xl" />
        }>
        <Plus /> Create New Order
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Create New Order</DialogTitle>
          <DialogDescription>
            Create an order for the inventory.
          </DialogDescription>
        </DialogHeader>
        <AddOrderForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function AddOrderForm({ onSuccess }: { onSuccess: () => void }) {
  const [state, formAction, pending] = useActionState(
    async (_prev: OrderState, formData: FormData) => {
      const result = await addOrder(formData);
      if (result.errors.form) toast.error(result.errors.form);
      if (Object.keys(result.errors).length === 0) {
        toast.success("Order created");
        onSuccess();
      }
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
        {orderFields.map(({ label, ...input }) => (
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


const supplierFields = [
  { name: "name", label: "Supplier name", placeholder: "e.g. Acme Electronics" },
  { name: "item", label: "Item name", placeholder: "e.g. Apple iPhone" },
] as const;

export function AddNewSupplier() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button className="cursor-pointer  hover:bg-chart-2 rounded-xl" />
        }>
        <Plus /> Add New Supplier
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Add New Supplier</DialogTitle>
          <DialogDescription>
            Add a supplier to the inventory.
          </DialogDescription>
        </DialogHeader>
        <AddSupplierForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function AddSupplierForm({ onSuccess }: { onSuccess: () => void }) {
  const [state, formAction, pending] = useActionState(
    async (_prev: SupplierState, formData: FormData) => {
      const result = await addSupplier(formData);
      if (result.errors.form) toast.error(result.errors.form);
      if (Object.keys(result.errors).length === 0) {
        toast.success("Supplier added");
        onSuccess();
      }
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
        {supplierFields.map(({ label, ...input }) => (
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
