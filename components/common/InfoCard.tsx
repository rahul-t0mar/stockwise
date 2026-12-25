import React from "react";
import { Card } from "../ui/card";
import { ArrowUpRight } from "lucide-react";

const InfoCard = ({
  label,
  value,
  changedInfo,
}: {
  label: string;
  value: number | string;
  changedInfo: string;
}) => {
  return (
    <Card className="pl-4 flex flex-col gap-1">
        <h1 className="text-accent-foreground">{label}</h1>
        <h1 className="text-3xl font-semibold pt-1 ">{value}</h1>
        <div className="flex gap-1 text-xs items-center text-chart-5 dark:text-ring">
          <ArrowUpRight size={15} /><p>{changedInfo}</p>
      </div>
    </Card>
  );
};

export default InfoCard;
