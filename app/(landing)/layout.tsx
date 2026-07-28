import type { ReactNode } from "react";

import Header from "./header/header";
import Footer from "./footer/footer";

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />

      {children}

      <Footer />
    </>
  );
}
