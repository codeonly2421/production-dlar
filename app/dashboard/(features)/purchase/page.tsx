import { getPurchases } from "./purchase-actions";
import PurchaseTable from "./components/purchase-table";

export default async function PurchasePage() {
  const purchases = await getPurchases();

  return (
    <div className="space-y-6">
      {/* <h1 className="text-2xl font-bold">Purchase</h1> */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Purchases</h1>

        <p className="text-muted-foreground">
          Manage purchase records and track business procurement activities.
        </p>
      </div>

      <PurchaseTable purchases={purchases} />
    </div>
  );
}
