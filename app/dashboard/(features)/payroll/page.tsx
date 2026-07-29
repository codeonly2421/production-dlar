import { getPayrolls } from "./payroll-actions";
import PurchaseTable from "./components/payroll-table";

export default async function PayrollPage() {
  const payrolls = await getPayrolls();

  return (
    <div className="space-y-6">
      {/* <h1 className="text-2xl font-bold">Payrolls</h1> */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Payroll</h1>

        <p className="text-muted-foreground">
          Manage employee payroll records and monitor salary transactions.
        </p>
      </div>

      <PurchaseTable payrolls={payrolls} />
    </div>
  );
}
