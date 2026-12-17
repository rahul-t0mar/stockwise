"use client";

import { useState } from "react";
import { EditItem } from "./EditItem";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export type Item = {
  id: number;
  name: string;
  type: string;
  rate: number | string;
  quantity: number;
};

type Sort = "none" | "asc" | "desc";
const PAGE_SIZE = 20;

export function InventoryTable({ items }: { items: Item[] }) {
  const [sort, setSort] = useState<Sort>("none");
  const [page, setPage] = useState(1);

  const sorted =
    sort === "none"
      ? items
      : [...items].sort((a, b) =>
          sort === "asc" ? a.quantity - b.quantity : b.quantity - a.quantity,
        );

  const nextSort: Sort =
    sort === "none" ? "asc" : sort === "asc" ? "desc" : "none";
  const Icon =
    sort === "asc" ? ArrowUp : sort === "desc" ? ArrowDown : ArrowUpDown;

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));

  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = sorted.slice(start, start + PAGE_SIZE);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1,
  );

  function goTo(e: React.MouseEvent, next: number) {
    e.preventDefault();
    if (next >= 1 && next <= totalPages) setPage(next);
  }

  const disabled = "pointer-events-none opacity-50";

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-right">Rate</TableHead>
            <TableHead
              className="text-right"
              aria-sort={
                sort === "asc"
                  ? "ascending"
                  : sort === "desc"
                    ? "descending"
                    : "none"
              }>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSort(nextSort);
                  setPage(1);
                }}>
                Quantity <Icon />
              </Button>
            </TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell>{item.type}</TableCell>
              <TableCell className="text-right">
                {Number(item.rate).toFixed(2)}
              </TableCell>
              <TableCell className="text-right">{item.quantity}</TableCell>
              <TableCell className="text-right">
                <EditItem item={item} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex flex-col items-center gap-2">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                aria-disabled={currentPage === 1}
                className={currentPage === 1 ? disabled : undefined}
                onClick={(e) => goTo(e, currentPage - 1)}
              />
            </PaginationItem>

            {pages.flatMap((p, i) => [
              i > 0 && p - pages[i - 1] > 1 ? (
                <PaginationItem key={`gap-${p}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : null,
              <PaginationItem key={p}>
                <PaginationLink
                  href="#"
                  isActive={p === currentPage}
                  onClick={(e) => goTo(e, p)}>
                  {p}
                </PaginationLink>
              </PaginationItem>,
            ])}

            <PaginationItem>
              <PaginationNext
                href="#"
                aria-disabled={currentPage === totalPages}
                className={currentPage === totalPages ? disabled : undefined}
                onClick={(e) => goTo(e, currentPage + 1)}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>

        <p className="text-sm text-muted-foreground">{items.length} items</p>
      </div>
    </div>
  );
}
