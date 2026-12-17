import { AddNewItem } from "@/components/common/AddNew";
import InfoCard from "@/components/common/InfoCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import React from "react";

const cardDetails = [
  { label: "Inventory Value", value: 28920, changedInfo: "+8.4% this month" },
  { label: "Active AKUs", value: 1284, changedInfo: "+32 added" },
  { label: "Low Stock", value: 18, changedInfo: "6 need action" },
  { label: "Open Orders", value: 12, changedInfo: "4 due today" },
];

const Dashboard = () => {
  return (
    <section className="h-full w-full px-5 py-3 scroll-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-primary text-2xl font-semibold px-5">Overview</h1>
          <p className="px-5 text-primary/70 text-sm">
            Your stock, orders and alerts at a glance.
          </p>
        </div>
        <div>
          <AddNewItem  />
        </div>
      </div>
      {/* card section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 items-center justify-between lg:pl-5 mt-5">
        {cardDetails.map((item,index) => (
          <InfoCard key={index} label={item.label} value={item.value} changedInfo={item.changedInfo} />
        ))}
      </div>
    </section>
  );
};

export default Dashboard;
