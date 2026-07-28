"use client";

import Header from "../(landing)/header/header";
import Footer from "../(landing)/footer/footer";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />

      <main>{children}</main>

      <Footer />
    </>
  );
}
