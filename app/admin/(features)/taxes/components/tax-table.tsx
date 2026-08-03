"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";

import type { Tax } from "../types";
import DeleteTaxDialog from "./delete-tax-dialog";

type TaxTableProps = {
  taxes: Tax[];
};

export default function TaxTable({ taxes }: TaxTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tax Records</CardTitle>
      </CardHeader>

      <CardContent>
        {taxes.length === 0 ? (
          <div className="flex min-h-32 items-center justify-center text-sm text-muted-foreground">
            No tax records found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Tax Type</th>
                  <th className="px-4 py-3 font-medium">User</th>
                  <th className="px-4 py-3 text-right font-medium">Amount</th>
                  <th className="px-4 py-3 text-right font-medium">Action</th>
                </tr>
              </thead>

              <tbody>
                {taxes.map((tax) => {
                  const date = new Date(tax.date);

                  return (
                    <tr key={tax.id} className="border-b last:border-0">
                      <td className="whitespace-nowrap px-4 py-3">
                        {date.toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </td>

                      <td className="px-4 py-3">{tax.taxType}</td>

                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium">{tax.user.businessName}</p>

                          <p className="text-xs text-muted-foreground">
                            {tax.user.firstName} {tax.user.lastName}
                          </p>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3 text-right font-medium">
                        {formatCurrency(tax.amount)}
                      </td>

                      <td className="px-4 py-3 text-right">
                        <DeleteTaxDialog tax={tax}>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />

                            <span className="sr-only">Delete tax</span>
                          </Button>
                        </DeleteTaxDialog>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
