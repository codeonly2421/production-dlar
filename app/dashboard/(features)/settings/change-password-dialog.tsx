// "use client";

// import { useTransition } from "react";

// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
//   DialogDescription,
// } from "@/components/ui/dialog";

// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { toast } from "sonner";

// import { updatePassword } from "./actions";

// export function ChangePasswordDialog({
//   open,
//   onOpenChange,
// }: {
//   open: boolean;
//   onOpenChange: (v: boolean) => void;
// }) {
//   const [isPending, startTransition] = useTransition();

//   const handleSubmit = (formData: FormData) => {
//     if (isPending) return;

//     const password = formData.get("password") as string;

//     startTransition(async () => {
//       const res = await updatePassword(password);

//       if (res.success) {
//         toast.success(res.message);

//         // 🔥 same anti-flicker pattern
//         setTimeout(() => {
//           onOpenChange(false);
//         }, 100);
//       } else {
//         toast.error(res.message);
//       }
//     });
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent onOpenAutoFocus={(e) => e.preventDefault()}>
//         <DialogHeader>
//           <DialogTitle>Change Password</DialogTitle>
//           <DialogDescription />
//         </DialogHeader>

//         <form action={handleSubmit} className="space-y-4">
//           <Input
//             name="password"
//             type="password"
//             placeholder="New Password"
//             minLength={6}
//             required
//           />
//           <p className="text-sm text-muted-foreground">
//             Password must be at least 6 characters long.
//           </p>

//           <DialogFooter>
//             <Button type="submit" disabled={isPending}>
//               {isPending ? "Updating..." : "Update Password"}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }

"use client";

import { useState, useTransition } from "react";
import { Eye, EyeOff } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { updatePassword } from "./actions";

export function ChangePasswordDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [isPending, startTransition] = useTransition();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (formData: FormData) => {
    if (isPending) return;

    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    startTransition(async () => {
      const res = await updatePassword(password);

      if (res.success) {
        toast.success(res.message);

        // 🔥 same anti-flicker pattern
        setTimeout(() => {
          onOpenChange(false);
        }, 100);
      } else {
        toast.error(res.message);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onOpenAutoFocus={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Change Password</DialogTitle>
          <DialogDescription />
        </DialogHeader>

        <form action={handleSubmit} className="space-y-4">
          {/* New Password */}
          <div className="relative">
            <Input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="New Password (min. 6 characters)"
              minLength={6}
              required
              className="pr-10"
            />

            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <Input
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              minLength={6}
              required
              className="pr-10"
            />

            <button
              type="button"
              onClick={() => setShowConfirmPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <p className="text-sm text-muted-foreground">
            Password must be at least 6 characters long.
          </p>

          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Updating..." : "Update Password"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
