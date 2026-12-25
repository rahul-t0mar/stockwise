import { AddNewItem } from "@/components/common/AddNew";
import InfoCard from "@/components/common/InfoCard";
import React from "react";
import { InventoryList } from "./InventoryList";
import { Suspense } from "react";

const inventoryCardDetails = [
  { label: "Total Items", value: 1284, changedInfo: "Across 8 categories" },
  { label: "Live Stock", value: 18, changedInfo: "Needs attention" },
  { label: "Out of Stock", value: 4, changedInfo: "Reorder Now" },
];

const Inventory = () => {
  return (
    <section className="h-full w-full px-5 py-3 scroll-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-primary text-2xl font-semibold px-5">
            Inventory
          </h1>
          <p className="px-5 text-primary/70 text-sm">
            Track every product, quantity and stock value.
          </p>
        </div>
        <div>
          <AddNewItem />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 items-center justify-between lg:pl-5 mt-5">
        {inventoryCardDetails.map((item) => (
          <InfoCard
            key={item.label}
            label={item.label}
            value={item.value}
            changedInfo={item.changedInfo}
          />
        ))}
      </div>

      <div className="lg:pl-5 mt-5">
        <Suspense
          fallback={
            <p className="text-sm text-muted-foreground">Loading items...</p>
          }>
          <InventoryList />
        </Suspense>
      </div>
    </section>
  );
};

export default Inventory;
