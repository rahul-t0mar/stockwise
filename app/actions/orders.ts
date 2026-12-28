"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export type OrderState = {
  errors: { supplierItem?: string; quantity?: string; form?: string };
};

export type SupplierItem = {
  itemId: number;
  supplierId: number;
  item: { name: string };
  supplier: { name: string };
};

type Supplier = {
  id: number;
  name: string;
  items: { item: { id: number; name: string } }[];
};

async function api(path: string, init: RequestInit = {}) {
  const token = (await cookies()).get("token")?.value; 
  return fetch(`${process.env.NEXT_PUBLIC_API_URL}/api${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
    headers: {
      "Content-Type": "application/json",
      ...init.headers,
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });
}

export async function getSupplierItems(): Promise<SupplierItem[] | null> {
  try {
    const res = await api("/suppliers");
    if (!res.ok) return null;

    const suppliers: Supplier[] = await res.json();
    return suppliers.flatMap((supplier) =>
      supplier.items.map(({ item }) => ({
        supplierId: supplier.id,
        itemId: item.id,
        item: { name: item.name },
        supplier: { name: supplier.name },
      })),
    );
  } catch {
    return null;
  }
}

export async function addOrder(formData: FormData): Promise<OrderState> {
  const [supplierId, itemId] = String(formData.get("supplierItem") ?? "")
    .split(":")
    .map(Number);
  const quantity = Number(formData.get("quantity"));
  const expectedDelivery = String(formData.get("expectedDelivery") ?? "");

  if (!supplierId || !itemId) {
    return (await getSupplierItems())
      ? { errors: { supplierItem: "Select an item and supplier." } }
      : {
          errors: { form: "Cannot load data. Check the server and database." },
        };
  }
  if (!Number.isInteger(quantity) || quantity <= 0) {
    return { errors: { quantity: "Enter a whole number greater than 0." } };
  }

  try {
    const res = await api("/orders", {
      method: "POST",
      body: JSON.stringify({ itemId, supplierId, quantity, expectedDelivery }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      return { errors: { form: data?.message ?? "Could not create order." } };
    }
  } catch {
    return { errors: { form: "Cannot reach the server. Please try again." } };
  }

  revalidatePath("/orders");
  return { errors: {} };
}

export async function updateOrderStatus(id: number, status: string) {
  try {
    const res = await api(`/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      return { error: String(data?.message ?? "Could not update order.") };
    }
  } catch {
    return { error: "Cannot reach the server. Please try again." };
  }

  revalidatePath("/orders");
  revalidatePath("/dashboard"); // DELIVERED adds stock
  return { error: null };
}

export async function getOrders() {
  try {
    const res = await api("/orders");
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}
