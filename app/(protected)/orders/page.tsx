import InfoCard from "@/components/common/InfoCard";
import React from "react";
import { AddNewOrder } from "@/components/common/AddNew";
import { OrderList } from "./OrderList";
import { Suspense } from "react";

const orderDetails = [
  { label: "Awaiting Pick", value: 12, changedInfo: "4 due today" },
  { label: "Packed", value: 8, changedInfo: "Ready to ship" },
  { label: "In Transit", value: 18, changedInfo: "On Schedule" },
];

export default function Orders({ searchParams }: PageProps<"/orders">) {
  return (
    <section className="h-full w-full px-5 py-3 scroll-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-primary text-2xl font-semibold px-5">Orders</h1>
          <p className="px-5 text-primary/70 text-sm">
            Keep fulfillment moving from the purchase to delivery
          </p>
        </div>
        <div>
          <AddNewOrder />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 items-center justify-between lg:pl-5 mt-5">
        {orderDetails.map((item) => (
          <InfoCard
            key={item.label}
            label={item.label}
            value={item.value}
            changedInfo={item.changedInfo}
          />
        ))}
      </div>

      <div className="lg:ml-5 mt-5">
         <Suspense fallback={<p className="text-sm text-muted-foreground">Loading orders...</p>}>
        <OrdersContent searchParams={searchParams} />
      </Suspense>
      </div>
    </section>
  );
}

async function OrdersContent({
  searchParams,
}: {
  searchParams: PageProps<"/orders">["searchParams"];
}) {
  const page = Math.max(1, Math.trunc(Number((await searchParams).page)) || 1);
  return <OrderList page={page} />;
}