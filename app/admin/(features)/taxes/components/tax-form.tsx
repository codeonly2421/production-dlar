// "use client";

// import { FormEvent, useState } from "react";
// import { Loader2, Plus } from "lucide-react";
// import { toast } from "sonner";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// import { createTax } from "../actions";
// import type { TaxUser } from "../types";

// type TaxFormProps = {
//   users: TaxUser[];
//   onCreated: () => void;
// };

// export default function TaxForm({ users, onCreated }: TaxFormProps) {
//   const [date, setDate] = useState("");
//   const [taxType, setTaxType] = useState("");
//   const [amount, setAmount] = useState("");
//   const [userId, setUserId] = useState("");

//   const [loading, setLoading] = useState(false);

//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     if (loading) return;

//     if (!date) {
//       toast.error("Please select a date.");
//       return;
//     }

//     if (!taxType.trim()) {
//       toast.error("Please enter a tax type.");
//       return;
//     }

//     const numericAmount = Number(amount);

//     if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
//       toast.error("Please enter a valid tax amount.");
//       return;
//     }

//     if (!userId) {
//       toast.error("Please select a target user.");
//       return;
//     }

//     try {
//       setLoading(true);

//       await createTax({
//         date,
//         taxType,
//         amount: numericAmount,
//         userId,
//       });

//       toast.success("Tax added successfully.");

//       setDate("");
//       setTaxType("");
//       setAmount("");
//       setUserId("");

//       onCreated();
//     } catch (error) {
//       toast.error(
//         error instanceof Error ? error.message : "Unable to add tax.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <form onSubmit={handleSubmit} className="space-y-5">
//       <div className="grid gap-5 md:grid-cols-2">
//         <div className="space-y-2">
//           <Label htmlFor="tax-date">Date</Label>

//           <Input
//             id="tax-date"
//             type="date"
//             value={date}
//             onChange={(event) => setDate(event.target.value)}
//             disabled={loading}
//           />
//         </div>

//         <div className="space-y-2">
//           <Label htmlFor="tax-type">Tax Type</Label>

//           <Input
//             id="tax-type"
//             placeholder="e.g. BIR"
//             value={taxType}
//             onChange={(event) => setTaxType(event.target.value)}
//             disabled={loading}
//             maxLength={100}
//           />
//         </div>

//         <div className="space-y-2">
//           <Label htmlFor="tax-amount">Amount</Label>

//           <Input
//             id="tax-amount"
//             type="number"
//             min="0.01"
//             step="0.01"
//             placeholder="0.00"
//             value={amount}
//             onChange={(event) => setAmount(event.target.value)}
//             disabled={loading}
//           />
//         </div>

//         <div className="space-y-2">
//           <Label>Target User</Label>

//           <Select
//             value={userId}
//             onValueChange={setUserId}
//             disabled={loading || users.length === 0}
//           >
//             <SelectTrigger className="w-full">
//               <SelectValue placeholder="Select a user" />
//             </SelectTrigger>

//             <SelectContent>
//               {users.map((user) => (
//                 <SelectItem key={user.id} value={user.id}>
//                   {user.businessName} — {user.firstName} {user.lastName}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>

//           {users.length === 0 && (
//             <p className="text-sm text-muted-foreground">
//               No active users are available.
//             </p>
//           )}
//         </div>
//       </div>

//       <Button type="submit" disabled={loading || users.length === 0}>
//         {loading ? (
//           <>
//             <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//             Adding...
//           </>
//         ) : (
//           <>
//             <Plus className="mr-2 h-4 w-4" />
//             Add Tax
//           </>
//         )}
//       </Button>
//     </form>
//   );
// }

"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { createTax } from "../actions";
import type { TaxUser } from "../types";

type TaxFormProps = {
  users: TaxUser[];
};

export default function TaxForm({ users }: TaxFormProps) {
  const router = useRouter();

  const [date, setDate] = useState("");
  const [taxType, setTaxType] = useState("");
  const [amount, setAmount] = useState("");
  const [userId, setUserId] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    if (!date) {
      toast.error("Please select a date.");
      return;
    }

    if (!taxType.trim()) {
      toast.error("Please enter a tax type.");
      return;
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      toast.error("Please enter a valid tax amount.");
      return;
    }

    if (!userId) {
      toast.error("Please select a target user.");
      return;
    }

    try {
      setLoading(true);

      await createTax({
        date,
        taxType,
        amount: numericAmount,
        userId,
      });

      toast.success("Tax added successfully.");

      setDate("");
      setTaxType("");
      setAmount("");
      setUserId("");

      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to add tax.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="tax-date">Date</Label>

          <Input
            id="tax-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            disabled={loading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tax-type">Tax Type</Label>

          <Input
            id="tax-type"
            placeholder="e.g. BIR"
            value={taxType}
            onChange={(event) => setTaxType(event.target.value)}
            disabled={loading}
            maxLength={100}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tax-amount">Amount</Label>

          <Input
            id="tax-amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            disabled={loading}
          />
        </div>

        <div className="space-y-2">
          <Label>Target User</Label>

          <Select
            value={userId}
            onValueChange={setUserId}
            disabled={loading || users.length === 0}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a user" />
            </SelectTrigger>

            <SelectContent>
              {users.map((user) => (
                <SelectItem key={user.id} value={user.id}>
                  {user.businessName} — {user.firstName} {user.lastName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {users.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No active users are available.
            </p>
          )}
        </div>
      </div>

      <Button type="submit" disabled={loading || users.length === 0}>
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Adding...
          </>
        ) : (
          <>
            <Plus className="mr-2 h-4 w-4" />
            Add Tax
          </>
        )}
      </Button>
    </form>
  );
}
