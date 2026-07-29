import { getExpenses } from "./expenses-actions";
import ExpensesTable from "./components/expenses-table";

export default async function ExpensesPage() {
  const expenses = await getExpenses();

  return (
    <div className="space-y-6">
      {/* <h1 className="text-2xl font-bold">Expenses</h1> */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>

        <p className="text-muted-foreground">
          Record, organize, and monitor all business expenses.
        </p>
      </div>

      <ExpensesTable expenses={expenses} />
    </div>
  );
}
