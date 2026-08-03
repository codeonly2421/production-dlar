import { getTaxUsers, getTaxes } from "./actions";
import TaxForm from "./components/tax-form";
import TaxTable from "./components/tax-table";

export default async function TaxesPage() {
  const [taxes, users] = await Promise.all([getTaxes(), getTaxUsers()]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Taxes</h1>

        <p className="text-muted-foreground">
          Manage tax records and assign them to users.
        </p>
      </div>

      <TaxForm users={users} />

      <TaxTable taxes={taxes} />
    </div>
  );
}
