import { InventoryTable, type Item } from "./InventoryTable";

export async function getItems(): Promise<Item[] | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/inventory`, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export async function InventoryList() {
  const items = await getItems();

  if (!items) {
    return (
      <p className="text-sm text-destructive">Could not load the inventory.</p>
    );
  }

  if (items.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No items in the inventory yet.
      </p>
    );
  }

  return <InventoryTable items={items} />;
}
