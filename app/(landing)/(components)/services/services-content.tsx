import { services } from "./services-data";

import ServicesCTA from "./services-cta";
import ServicesHero from "./services-hero";
import ServicesItem from "./services-item";

export default function ServicesContent() {
  return (
    <>
      <ServicesHero />

      <div
        className="
    mt-20
    space-y-16
    sm:mt-24
    sm:space-y-20
    lg:mt-28
    lg:space-y-28
  "
      >
        {services.map((service) => (
          <ServicesItem key={service.title} service={service} />
        ))}
      </div>

      <ServicesCTA />
    </>
  );
}
