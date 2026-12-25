"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export type SupplierState = {
  errors: { name?: string; item?: string; form?: string };
  supplierId?: number; // set when the supplier was created
};

async function api(path: string, init: RequestInit = {}) {
  const token = (await cookies()).get("token")?.value; // use your cookie name
  return fetch(`${process.env.API_URL}${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });
}

async function get(path: string) {
  try {
    const res = await api(path);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

// Returns the response data or an error message
async function post(path: string, body: object, fallback: string) {
  try {
    const res = await api(path, { method: "POST", body: JSON.stringify(body) });
    const data = await res.json().catch(() => null);
    return res.ok
      ? { data, error: null }
      : { data: null, error: String(data?.message ?? fallback) };
  } catch {
    return { data: null, error: "Cannot reach the server. Please try again." };
  }
}

function refresh() {
  revalidatePath("/suppliers");
  revalidatePath("/orders"); // the order dropdown lists supplier items
}

export async function getSuppliers() {
  return get("/suppliers");
}

export async function getSupplierDetails(id: number) {
  return get(`/suppliers/${id}`);
}

export async function addSupplier(formData: FormData): Promise<SupplierState> {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) {
    return { errors: { name: "Enter the supplier name." } };
  }

  const { data, error } = await post(
    "/suppliers",
    { name },
    "Could not add supplier.",
  );
  if (error) return { errors: { form: error } };

  refresh();
  return { errors: {}, supplierId: data?.id };
}

export async function addSupplierItem(
  supplierId: number,
  formData: FormData,
): Promise<SupplierState> {
  const itemId = Number(formData.get("itemId"));
  if (!Number.isInteger(itemId) || itemId <= 0) {
    return { errors: { item: "Select an item." } };
  }

  const { error } = await post(
    `/suppliers/${supplierId}/items`,
    { itemId },
    "Could not add item to supplier.",
  );
  if (error) return { errors: { form: error } };

  refresh();
  revalidatePath(`/suppliers/${supplierId}`);
  return { errors: {} };
}

export async function updateSupplier(id: number, name: string) {
  const trimmed = name.trim();
  if (!trimmed) return { error: "Enter the supplier name." };

  try {
    const res = await api(`/suppliers/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ name: trimmed }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      return { error: String(data?.message ?? "Could not update supplier.") };
    }
  } catch {
    return { error: "Cannot reach the server. Please try again." };
  }

  refresh();
  revalidatePath(`/suppliers/${id}`);
  return { error: null };
}
