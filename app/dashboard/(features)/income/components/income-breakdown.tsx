// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { formatCurrency } from "@/lib/format";

// export default function IncomeBreakdown(props: any) {
//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>Breakdown</CardTitle>
//       </CardHeader>

//       <CardContent className="space-y-2">
//         <div className="flex justify-between">
//           <span>Sales (With Receipt)</span>
//           <span>{formatCurrency(props.salesWithReceipt)}</span>
//         </div>

//         <div className="flex justify-between">
//           <span>Sales (Without Receipt)</span>
//           <span>{formatCurrency(props.salesWithoutReceipt)}</span>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";

type IncomeBreakdownProps = {
  salesWithReceipt: number;
  salesWithoutReceipt: number;
  totalPurchases: number;
  totalExpenses: number;
  totalPayroll: number;
  totalTaxes: number;
};

export default function IncomeBreakdown({
  salesWithReceipt,
  salesWithoutReceipt,
  totalPurchases,
  totalExpenses,
  totalPayroll,
  totalTaxes,
}: IncomeBreakdownProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Breakdown</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        <div className="flex justify-between">
          <span>Sales (With Receipt)</span>
          <span>{formatCurrency(salesWithReceipt)}</span>
        </div>

        <div className="flex justify-between">
          <span>Sales (Without Receipt)</span>
          <span>{formatCurrency(salesWithoutReceipt)}</span>
        </div>

        <div className="flex justify-between">
          <span>Purchases</span>
          <span>{formatCurrency(totalPurchases)}</span>
        </div>

        <div className="flex justify-between">
          <span>Expenses</span>
          <span>{formatCurrency(totalExpenses)}</span>
        </div>

        <div className="flex justify-between">
          <span>Payroll</span>
          <span>{formatCurrency(totalPayroll)}</span>
        </div>

        {totalTaxes > 0 && (
          <div className="flex justify-between border-t pt-2">
            <span>Taxes</span>
            <span>{formatCurrency(totalTaxes)}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
