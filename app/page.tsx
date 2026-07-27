import Footer from "./(landing)/(components)/footer/footer";
import Header from "./(landing)/(components)/header/header";
import Hero from "./(landing)/(components)/hero/hero";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
      </main>
      <Footer />
    </>
  );
}
