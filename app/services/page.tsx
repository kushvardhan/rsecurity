
import { PageHeader } from "@/src/components/ui/PageHeader";
import { Services } from "@/src/components/services/Services";
// import { OutsourcingServices } from "@/src/components/services/OutsourcingServices";
import { ALSO_SERVICES } from "@/src/data/services";
import Link from "next/link";
import ServicesShowcaseSection from "@/src/components/services/FeaturedServicesSection";
import LegacyAndApproachSection from "@/src/components/services/LegacyAndApproachSection";

export const metadata = {
  title: "Security Services | Industrial, Mining, Escort, Institutional, Event Security",
  description:
    "Professional security services across Jharkhand, Bihar & Odisha. Industrial, Mining, Escort, Institutional and Event security by ex-servicemen led teams.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Services" }]}
        title="Our Services"
        subtitle="Disciplined protection for every sector — backed by certified training and ex-servicemen leadership."
      />

      <main className="flex-1">
        {/* <Services /> */}
        <ServicesShowcaseSection/>

        {/* <OutsourcingServices /> */}

        <LegacyAndApproachSection/>

        {/* <section
          className="bg-white py-[var(--section-y)]"
          aria-labelledby="also-services"
        >
          <div className="mx-auto max-w-[1240px] px-[clamp(16px,4vw,48px)]">
            <h2
              id="also-services"
              className="mb-10 text-center font-serif text-3xl font-medium text-[var(--color-grey-dark)] md:text-4xl"
            >
              Also Available
            </h2>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {ALSO_SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group rounded-sm border border-[var(--color-grey-soft)] bg-white p-6 transition-all hover:border-[var(--color-accent)] hover:shadow-soft"
                >
                  <h3 className="font-medium text-[var(--color-grey-dark)] transition-colors group-hover:text-[var(--color-accent)]">
                    {service.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section> */}
      </main>
    </>
  );
}
