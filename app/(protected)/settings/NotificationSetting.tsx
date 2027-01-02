"use client";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const notificationDetails = [
  { id: "email", label: "Email Notifications", value: "Enabled" },
  { id: "push", label: "Push Notifications", value: "Disabled" },
  { id: "inventory", label: "Low Inventory Notifications", value: "Enabled" },
];

const NotificationSetting = () => {
  const [notifications, setNotifications] = useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(
        notificationDetails.map((item) => [item.id, item.value === "Enabled"]),
      ),
  );

  const setSelectedNotification = (id: string, checked: boolean) => {
    setNotifications((prev) => ({ ...prev, [id]: checked }));
  };

  return (
    <Card className="px-5">
      <Label className="text-lg text-muted-foreground">
        Notification Settings :
      </Label>
      <div>
        {notificationDetails.map((item) => {
          const enabled = notifications[item.id];

          return (
            <div
              key={item.id}
              className="flex items-center justify-between mt-2">
              <Label className="text-muted-foreground">{item.label}</Label>
              <div className="flex items-center space-x-2">
                <Label
                  htmlFor={item.id}
                  className={
                    enabled ? "text-muted-foreground" : "text-foreground"
                  }>
                  Disable
                </Label>
                <Switch
                  id={item.id}
                  checked={enabled}
                  onCheckedChange={(checked) =>
                    setSelectedNotification(item.id, checked)
                  }
                />
                <Label
                  htmlFor={item.id}
                  className={
                    enabled ? "text-foreground" : "text-muted-foreground"
                  }>
                  Enable
                </Label>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default NotificationSetting;
