import { getSales } from "./sale-actions";
import SaleTable from "./components/sale-table";

export default async function SalesPage() {
  const sales = await getSales();

  return (
    <div className="space-y-6">
      {/* <h1 className="text-2xl font-bold">Sales</h1> */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sales</h1>

        <p className="text-muted-foreground">
          Manage and monitor all sales transactions.
        </p>
      </div>
      <SaleTable sales={sales} />
    </div>
  );
}
