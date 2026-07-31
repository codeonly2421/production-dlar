// "use client";

// import { useRouter, useSearchParams } from "next/navigation";
// import { useState } from "react";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";

// export default function IncomeFilters() {
//   const router = useRouter();
//   const params = useSearchParams();

//   const [startDate, setStartDate] = useState(params.get("startDate") || "");
//   const [endDate, setEndDate] = useState(params.get("endDate") || "");

//   function apply() {
//     const q = new URLSearchParams();

//     if (startDate) q.set("startDate", startDate);
//     if (endDate) q.set("endDate", endDate);

//     router.push(`?${q.toString()}`);
//   }

//   return (
//     <div className="flex gap-2">
//       <Input
//         type="date"
//         value={startDate}
//         onChange={(e) => setStartDate(e.target.value)}
//       />
//       <Input
//         type="date"
//         value={endDate}
//         onChange={(e) => setEndDate(e.target.value)}
//       />
//       <Button onClick={apply}>Filter</Button>
//     </div>
//   );
// }

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function IncomeFilters() {
  const router = useRouter();
  const params = useSearchParams();

  const [startDate, setStartDate] = useState(params.get("startDate") || "");
  const [endDate, setEndDate] = useState(params.get("endDate") || "");

  function apply() {
    const q = new URLSearchParams();

    if (startDate) q.set("startDate", startDate);
    if (endDate) q.set("endDate", endDate);

    router.push(`?${q.toString()}`);
  }

  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">
        Select a date range to filter the report.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            From
          </label>
          <Input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div className="flex-1">
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            To
          </label>
          <Input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <Button onClick={apply} className="w-full sm:w-auto">
          Filter
        </Button>
      </div>
    </div>
  );
}
