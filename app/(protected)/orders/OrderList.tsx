import { getOrders } from "@/app/actions/orders";
import { Badge } from "@/components/ui/badge";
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
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { EditOrder } from "./EditOrder";

type Order = {
  id: number;
  quantity: number;
  unitRate: string | number;
  totalValue: string | number;
  status: string;
  orderedAt: string;
  expectedDelivery: string | null;
  orderedBy: { name: string } | null;
  supplierItem: { item: { name: string }; supplier: { name: string } };
};

const formatDate = (value: string | null) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "—";

const ItemsPerPage = 20

export async function OrderList({ page }: { page: number }) {
  const orders: Order[] | null = await getOrders();

  if (!orders) {
    return <p className="text-sm text-destructive">Could not load orders.</p>;
  }

  if (orders.length === 0) {
    return <p className="text-sm text-muted-foreground">No orders yet.</p>;
  }
  const totalPages = Math.ceil(orders.length / ItemsPerPage);
  const current = Math.min(page, totalPages);
  const visible = orders.slice((current - 1) * ItemsPerPage, current * ItemsPerPage);
  const disabled = "pointer-events-none opacity-50";
  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Item</TableHead>
            <TableHead>Supplier</TableHead>
            <TableHead className="text-right">Quantity</TableHead>
            <TableHead className="text-right">Unit rate</TableHead>
            <TableHead className="text-right">Total</TableHead>
            <TableHead>Ordered by</TableHead>
            <TableHead>Ordered on</TableHead>
            <TableHead>Expected</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((order) => (
            <TableRow key={order.id}>
              <TableCell>#{order.id}</TableCell>
              <TableCell className="font-medium">
                {order.supplierItem.item.name}
              </TableCell>
              <TableCell>{order.supplierItem.supplier.name}</TableCell>
              <TableCell className="text-right">{order.quantity}</TableCell>
              <TableCell className="text-right">
                {Number(order.unitRate).toFixed(2)}
              </TableCell>
              <TableCell className="text-right">
                {Number(order.totalValue).toFixed(2)}
              </TableCell>
              <TableCell>{order.orderedBy?.name ?? "—"}</TableCell>
              <TableCell>{formatDate(order.orderedAt)}</TableCell>
              <TableCell>{formatDate(order.expectedDelivery)}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    order.status === "CANCELLED" ? "destructive" : "secondary"
                  }>
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <EditOrder id={order.id} status={order.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={`/orders?page=${Math.max(1, current - 1)}`}
              className={current === 1 ? disabled : undefined}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href={`/orders?page=${current}`} isActive>
              {current}
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              href={`/orders?page=${Math.min(totalPages, current + 1)}`}
              className={current === totalPages ? disabled : undefined}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
