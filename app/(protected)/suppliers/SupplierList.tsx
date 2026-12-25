import { getSuppliers } from "@/app/actions/suppliers";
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
import { EditSupplier } from "./EditSupplier";

type Supplier = {
  id: number;
  name: string;
  items: { item: { id: number; name: string } }[];
};

const ItemsPerPage = 20;

export async function SupplierList({ page }: { page: number }) {
  const suppliers: Supplier[] | null = await getSuppliers();

  if (!suppliers) {
    return (
      <p className="text-sm text-destructive">Could not load suppliers.</p>
    );
  }

  if (suppliers.length === 0) {
    return <p className="text-sm text-muted-foreground">No suppliers yet.</p>;
  }

  const totalPages = Math.ceil(suppliers.length / ItemsPerPage);
  const current = Math.min(page, totalPages);
  const visible = suppliers.slice(
    (current - 1) * ItemsPerPage,
    current * ItemsPerPage,
  );
  const disabled = "pointer-events-none opacity-50";

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Supplier</TableHead>
            <TableHead>Items sold</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((supplier) => (
            <TableRow key={supplier.id}>
              <TableCell>#{supplier.id}</TableCell>
              <TableCell className="font-medium">{supplier.name}</TableCell>
              <TableCell>
                {supplier.items?.length ? (
                  <div className="flex flex-wrap gap-1">
                    {supplier.items.map(({ item }) => (
                      <Badge key={item.id} variant="secondary">
                        {item.name}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  "—"
                )}
              </TableCell>
              <TableCell className="text-right">
                <EditSupplier id={supplier.id} name={supplier.name} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={`/suppliers?page=${Math.max(1, current - 1)}`}
              className={current === 1 ? disabled : undefined}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href={`/suppliers?page=${current}`} isActive>
              {current}
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              href={`/suppliers?page=${Math.min(totalPages, current + 1)}`}
              className={current === totalPages ? disabled : undefined}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
