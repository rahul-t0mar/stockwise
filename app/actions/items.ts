"use server";

import { revalidatePath } from "next/cache";

export type ItemState = {
  errors: {
    name?: string;
    type?: string;
    rate?: string;
    quantity?: string;
    form?: string;
  };
};

export async function addItem(formData: FormData): Promise<ItemState> {
  const name = String(formData.get("name") ?? "").trim();
  const type = String(formData.get("type") ?? "").trim();
  const rate = Number(formData.get("rate"));
  const quantity = Number(formData.get("quantity"));

  const errors: ItemState["errors"] = {};
  if (!name) errors.name = "Name cannot be empty or only spaces.";
  if (!type) errors.type = "Type cannot be empty or only spaces.";
  if (!(rate > 0)) errors.rate = "Rate must be greater than 0.";
  if (!Number.isInteger(quantity) || quantity < 0)
    errors.quantity = "Enter a whole number, 0 or more.";
  if (Object.keys(errors).length) return { errors };

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/inventory`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, type, rate, quantity }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      return { errors: { form: data?.message ?? "Could not save item." } };
    }
  } catch {
    return { errors: { form: "Cannot reach the server. Please try again." } };
  }

  revalidatePath("/dashboard");
  return { errors: {} };
}

async function send(path: string, method: string, body?: object) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/inventory/${path}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return null;
    const data = await res.json().catch(() => null);
    return String(data?.message ?? "Request failed.");
  } catch {
    return "Cannot reach the server. Please try again.";
  }
}

export async function updateItem(id: number, formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const type = String(formData.get("type") ?? "").trim();
  const change = Number(formData.get("change"));

  if (!Number.isInteger(id) || !name || !type || !Number.isInteger(change)) {
    return { error: "Enter a name, a type and a whole number." };
  }

  let error = await send(`${id}`, "PATCH", { name, type });
  if (!error && change !== 0) {
    error = await send(`${id}/quantity`, "PATCH", { change });
  }

  revalidatePath("/dashboard");
  return { error };
}

export async function deleteItem(id: number) {
  if (!Number.isInteger(id)) return { error: "Invalid item." };

  const error = await send(`${id}`, "DELETE");
  revalidatePath("/dashboard");
  return { error };
}
