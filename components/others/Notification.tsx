"use client";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NotificationButtonProps {
  count?: number; // unread notifications
  onClick?: () => void;
}

export function NotificationButton({
  count = 0,
  onClick,
}: NotificationButtonProps) {
  const label = count > 0 ? `Notifications, ${count} unread` : "Notifications";

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      onClick={onClick}
      className="relative rounded-lg text-foreground/80 cursor-pointer border border-foreground/40">
      <Bell size={22} />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-medium leading-none text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Button>
  );
}
