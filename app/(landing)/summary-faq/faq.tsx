import FAQContent from "./faq-content";

export default function FAQ() {
  return (
    <section
      className="
        py-20

        sm:py-24

        lg:py-28
      "
    >
      <div
        className="
          mx-auto
          max-w-7xl
          px-6

          lg:px-8
        "
      >
        <FAQContent />
      </div>
    </section>
  );
}
