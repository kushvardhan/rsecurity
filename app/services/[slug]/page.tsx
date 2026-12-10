import { notFound } from "next/navigation";
import { PageHeader } from "@/src/components/ui/PageHeader";
import {
  FEATURED_SERVICES,
  ALSO_SERVICES,
  type FeaturedService,
} from "@/src/data/services";
import { TrainingClient } from "@/src/components/TrainingClient";
import Image from "next/image";
import Link from "next/link";
import { IndustrialSecurityClient } from "@/src/components/IndustrialSecurityClient";
import { ManpowerClient } from "@/src/components/ManPowerClient";

const DYNAMIC_SERVICE_SLUGS = ["industrial", "manpower", "training"] as const;

export async function generateStaticParams() {
  const allServices = [...FEATURED_SERVICES, ...ALSO_SERVICES];
  const slugSet = new Set<string>([
    ...allServices.map((s) => s.slug),
    ...DYNAMIC_SERVICE_SLUGS,
  ]);

  return Array.from(slugSet).map((slug) => ({ slug }));
}

function resolveServiceRecord(slug: string) {
  const matched = [...FEATURED_SERVICES, ...ALSO_SERVICES].find(
    (s) => s.slug === slug
  );
  if (matched) return matched;

  if (slug === "industrial") {
    return {
      slug: "industrial",
      title: "Industrial & Security Services",
      short:
        "Industrial, Mines, Retail, Hotel, Hospitals, and Township security operations.",
      long: "Protection of industrial installations, resources, utilities, materials, and classified information, paired with disciplined mine site access control, emergency accountability, and high-speed patrol vehicles.",
      image: "/services/01.png",
    };
  }

  if (slug === "manpower") {
    return {
      slug: "manpower",
      title: "Manpower & Outsourcing",
      short:
        "Recruitment, selection, and compliant manpower supply tailored to operational requirements.",
      long: "Structured manpower deployment across commercial, industrial, and institutional operations with verified credentials and reliable shift supervision.",
      image: "/services/02.jpeg",
    };
  }

  if (slug === "training") {
    return {
      slug: "training",
      title: "Training & Certification",
      short:
        "NSDC, THSC, MEPSC, CAPSI & SMART accredited training centres and skill programs.",
      long: "Structured training modules across approved centres designed to prepare candidates with practical skills, workplace discipline, and industry-aligned readiness.",
      image: "/services/04.jpeg",
    };
  }

  return undefined;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = resolveServiceRecord(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  const featured = service as FeaturedService;
  const description =
    "short" in featured && featured.short
      ? featured.short
      : `${service.title} services by Ranchi Security`;

  return {
    title: `${service.title} | Ranchi Security`,
    description,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = resolveServiceRecord(slug);

  if (!service) {
    notFound();
  }

  const isFeatured = FEATURED_SERVICES.some((s) => s.slug === slug);
  const featured = service as FeaturedService;
  const heroImage =
    "image" in featured && featured.image ? featured.image : "/services/01.png";

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        title={service.title}
        subtitle={
          "short" in featured && featured.short ? featured.short : undefined
        }
        backgroundImage={heroImage}
      />

      {slug === "industrial" ? (
        <IndustrialSecurityClient
          heroImage={heroImage}
          serviceTitle={service.title}
        />
      ) : slug === "manpower" ? (
        <ManpowerClient
          heroImage={heroImage}
          serviceTitle={service.title}
        />
      ) : slug === "training" ? (
        <TrainingClient
          heroImage={heroImage}
          serviceTitle={service.title}
        />
      ) : (
        <main className="flex-1 bg-white">
          {isFeatured && "image" in featured && "long" in featured && (
            <section className="py-[var(--section-y)]">
              <div className="mx-auto max-w-[1240px] px-[clamp(16px,4vw,48px)]">
                <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[var(--color-grey-soft)]">
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div
                    className="prose prose-lg max-w-none text-[var(--color-grey-dark)]"
                    style={{
                      fontFamily: "var(--font-sans)",
                      lineHeight: "1.8",
                    }}
                  >
                    <p className="text-[17px] leading-relaxed md:text-[19px]">
                      {featured.long}
                    </p>
                    <div className="not-prose mt-8 flex flex-col gap-3 sm:flex-row">
                      <Link
                        href="/contact"
                        className="inline-flex h-12 items-center justify-center rounded-sm bg-[var(--color-accent)] px-6 text-[12px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                      >
                        Request a Quote
                      </Link>
                      <Link
                        href="tel:+916512280191"
                        className="inline-flex h-12 items-center justify-center rounded-sm border border-[var(--color-grey-soft)] bg-white px-6 text-[12px] font-bold uppercase tracking-widest text-[var(--color-grey-dark)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                      >
                        Call Us
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {!isFeatured && (
            <section className="mx-auto max-w-3xl px-[clamp(16px,4vw,48px)] py-[var(--section-y)] text-center">
              <p className="text-base leading-relaxed text-[var(--color-grey-dark)] md:text-lg">
                {service.title} services are available. Please contact us for
                detailed information and customised solutions.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center rounded-sm bg-[var(--color-accent)] px-6 text-[12px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                >
                  Request a Quote
                </Link>
                <Link
                  href={`tel:+91${
                    service.title.includes("Industrial")
                      ? "6512280191"
                      : "9234012013"
                  }`}
                  className="inline-flex h-12 items-center justify-center rounded-sm border border-[var(--color-grey-soft)] bg-white px-6 text-[12px] font-bold uppercase tracking-widest text-[var(--color-grey-dark)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Call Us
                </Link>
              </div>
            </section>
          )}
        </main>
      )}

      {/* Related Services */}
      {/* <section
        className="bg-[var(--color-paper)] py-[var(--section-y)]"
        aria-labelledby="related-services"
      >
        <div className="mx-auto max-w-[1240px] px-[clamp(16px,4vw,48px)]">
          <h2
            id="related-services"
            className="mb-10 text-center font-serif text-3xl font-medium text-[var(--color-grey-dark)] md:text-4xl"
          >
            Other Services
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {[...FEATURED_SERVICES, ...ALSO_SERVICES]
              .filter((s) => s.slug !== slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-sm border border-[var(--color-grey-soft)] bg-white p-6 transition-all hover:border-[var(--color-accent)] hover:shadow-soft"
                >
                  <h3 className="font-medium text-[var(--color-grey-dark)] transition-colors group-hover:text-[var(--color-accent)]">
                    {s.title}
                  </h3>
                </Link>
              ))}
          </div>
        </div>
      </section> */}
    </>
  );
}