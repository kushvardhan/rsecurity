
import Image from "next/image";

const outsourcingServices = [
  "Data Operation",
  "House Keeping",
  "Driving",
  "Office Assistance",
];

export function OutsourcingServices() {
  return (
    <section
      id="outsourcing"
      className="bg-[#f7f6f3] py-14 sm:py-16 lg:py-20"
      aria-labelledby="outsourcing-heading"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <div className="mb-9 flex flex-col justify-between gap-4 border-b border-[#dedbd5] pb-7 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-[2px] w-7 bg-[#850025]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#850025]">
                Beyond Security
              </span>
            </div>

            <h2
              id="outsourcing-heading"
              className="font-serif text-3xl font-semibold tracking-tight text-[#211d1b] sm:text-4xl lg:text-[46px]"
            >
              Outsourcing{" "}
              <span className="font-normal italic text-[#850025]">
                Services
              </span>
            </h2>
          </div>

          <p className="max-w-[420px] text-sm leading-6 text-[#716c66]">
            Reliable workforce and operational support to help businesses
            manage their everyday requirements efficiently.
          </p>
        </div>

        {/* Main content */}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.5fr] lg:gap-12">

          {/* Image */}
          <div className="relative min-h-[220px] overflow-hidden bg-[#e9e5df] sm:min-h-[280px] lg:min-h-[340px]">
            <Image
              src="https://rsecurity.in/images/outsourcing.png"
              alt="RSP outsourcing services"
              fill
              sizes="(max-width: 1024px) 100vw, 38vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7">
              <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.22em] text-white/75">
                Reliable support. Every day.
              </span>
              <p className="max-w-[300px] font-serif text-2xl leading-tight text-white sm:text-3xl">
                People who keep businesses moving.
              </p>
            </div>
          </div>

          {/* Services list */}
          <div className="flex flex-col justify-center">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#850025]">
                Our capabilities
              </span>
              <span className="font-mono text-xs text-[#928b83]">
                09 SERVICES
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {outsourcingServices.map((service, index) => (
                <div
                  key={service}
                  className="group flex items-center gap-4 border-b border-[#dedbd5] py-[17px] transition-colors duration-200 hover:border-[#850025]"
                >
                  <span className="font-mono text-[11px] text-[#a49b92] transition-colors group-hover:text-[#850025]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-[15px] font-medium text-[#302b27] transition-colors group-hover:text-[#850025]">
                    {service}
                  </span>

                  <span className="ml-auto text-sm text-[#850025] opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100">
                    ↗
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#89827b]">
                Diverse capabilities. One dependable partner.
              </p>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 border-b border-[#850025] pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#850025] transition-all hover:gap-4"
              >
                Discuss your requirements
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
