import { AddNewSupplier } from "@/components/common/AddNew";
import React, { Suspense } from "react";
import { SupplierList } from "./SupplierList";
import InfoCard from "@/components/common/InfoCard";


const supplierDetails = [
  {label:"Active Suppliers", value: 12, changedInfo: "4 due today" },
  {label:"Open Purchase Orders", value: 7, changedInfo:"10540 total"},  
  {label:"Avg. Lead Time", value: "11 days", changedInfo:"2 days"},  
]

const Suppliers = ({ searchParams }: PageProps<"/suppliers">) => {
  return (
    <section className="h-full w-full px-5 py-3 scroll-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-primary text-2xl font-semibold px-5">
            Suppliers
          </h1>
          <p className="px-5 text-primary/70 text-sm">
            Keep fulfillment moving from the purchase to delivery
          </p>
        </div>
        <div>
          <AddNewSupplier />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 items-center justify-between lg:pl-5 mt-5">
        {supplierDetails.map((item) => (
          <InfoCard
            key={item.label}
            label={item.label}
            value={item.value}
            changedInfo={item.changedInfo}
          />
        ))}
      </div>

      <div className="lg:ml-5 mt-5">
        <Suspense
          fallback={
            <p className="text-sm text-muted-foreground">Loading orders...</p>
          }>
          <SupplierContent searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
};

export default Suppliers;

async function SupplierContent({
  searchParams,
}: {
  searchParams: PageProps<"/orders">["searchParams"];
}) {
  const page = Math.max(1, Math.trunc(Number((await searchParams).page)) || 1);
  return <SupplierList page={page} />;
}
