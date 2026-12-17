"use client";

import { SubmitEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const PLACEHOLDER = "Search products, orders, suppliers, etc.";

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/search?q=${encodeURIComponent(q)}`); // adjust to your route
    setOpen(false);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="hidden items-center gap-2 lg:flex">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={PLACEHOLDER}
          className="bg-background focus-visible:ring-0 focus-visible:ring-offset-0 rounded-xl lg:w-xl xl:w-2xl"
        />
        <button
          type="submit"
          aria-label="Search"
          className="rounded-lg border border-secondary-foreground/50 p-1 text-foreground/80 hover:bg-accent cursor-pointer">
          <Search size={22} />
        </button>
      </form>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          aria-label="Open search"
          className="rounded-lg border border-input p-1 text-foreground/80 hover:bg-accent lg:hidden">
          <Search size={22} />
        </DialogTrigger>

        <DialogContent
          showCloseButton={false}
          className="top-24 translate-y-0 p-4 sm:max-w-lg">
          <DialogTitle className="sr-only">Search</DialogTitle>
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={PLACEHOLDER}
              className="bg-background rounded-2xl focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <button
              type="submit"
              aria-label="Search"
              className="rounded-lg border border-input p-1 text-foreground/80 hover:bg-accent">
              <Search size={22} />
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
