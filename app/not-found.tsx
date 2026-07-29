// export default function NotFound() {
//   return (
//     <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
//       <h1 className="text-6xl font-bold">404</h1>

//       <p className="mt-3 text-muted-foreground">
//         The page you’re looking for doesn’t exist.
//       </p>

//       <a
//         href="/"
//         className="mt-6 rounded-xl bg-black px-4 py-2 text-white hover:opacity-90"
//       >
//         Go back home
//       </a>
//     </div>
//   );
// }
import Image from "next/image";
import Link from "next/link";
import { Home, SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-50 to-blue-50 px-6">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        {/* Logo */}
        <Image
          src="/dlar-final-logo.png"
          alt="DLAR System"
          width={90}
          height={90}
          priority
          className="mb-6"
        />

        {/* Error Icon */}
        <div className="mb-5 rounded-full bg-blue-100 p-5 text-[#004AAD]">
          <SearchX className="h-12 w-12" />
        </div>

        {/* 404 */}
        <h1 className="text-7xl font-extrabold tracking-tight text-[#004AAD]">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          Page Not Found
        </h2>

        <p className="mt-4 max-w-md text-muted-foreground">
          Sorry, the page you're looking for doesn't exist, has been moved, or
          the link may be incorrect.
        </p>

        {/* Button */}
        <Button
          asChild
          size="lg"
          className="mt-8 bg-[#004AAD] text-white hover:bg-[#003b8a]"
        >
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Go Back Home
          </Link>
        </Button>

        {/* Footer */}
        <p className="mt-12 text-sm text-muted-foreground">
          © {new Date().getFullYear()} DLAR System
          {/* <br />
          Digital Land Acquisition & Revenue Management System */}
        </p>
      </div>
    </main>
  );
}
