"use client";

import Header from "../(landing)/(components)/header/header";
import Footer from "../(landing)/(components)/footer/footer";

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
