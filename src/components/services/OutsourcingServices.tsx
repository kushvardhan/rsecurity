const RSS_OUTSOURCING_SERVICES = [
  {
    name: "Data Operation",
    detail: "Data processing, daily MIS reports and organised documentation.",
    highlights: ["Daily MIS", "Record Accuracy", "Structured Logs"],
    tone: "maroon",
  },
  {
    name: "House Keeping",
    detail: "Clean, hygienic and well-maintained professional spaces.",
    highlights: ["Sanitisation", "Shift Coverage", "Site Upkeep"],
    tone: "light",
  },
  {
    name: "Driving",
    detail: "Verified drivers for executive travel and site transportation.",
    highlights: ["Vetted Drivers", "Executive Transit", "On-Time Routes"],
    tone: "light",
  },
  {
    name: "Office Assistance",
    detail: "Front-desk support, file management and daily office coordination.",
    highlights: ["Front Desk", "File Handling", "Admin Support"],
    tone: "maroon",
  },
] as const;

export function OutsourcingServices() {
  return (
    <section
      id="rss-outsourcing-section"
      aria-labelledby="rss-outsourcing-heading"
      className="h-60vh"
    >
      <div className="rss-os-wrap">
        <header className="rss-os-head">
          <div>
            <span className="rss-os-eyebrow">Outsourcing Services</span>
            <h2 id="rss-outsourcing-heading" className="rss-os-heading">
              Everyday <em>workforce.</em>
            </h2>
          </div>

          <p className="rss-os-summary">
            Dependable operational staff for daily business and site needs.
          </p>
        </header>

        <div className="rss-os-matrix">
          {RSS_OUTSOURCING_SERVICES.map((service, index) => (
            <article
              key={service.name}
              className={`rss-os-cell ${
                service.tone === "maroon"
                  ? "rss-os-cell--maroon"
                  : "rss-os-cell--light"
              }`}
            >
              <div className="rss-os-cell-top">
                <h3 className="rss-os-cell-title">{service.name}</h3>
                <span className="rss-os-num">0{index + 1}</span>
              </div>

              <div className="rss-os-cell-content">
                <p className="rss-os-cell-desc">{service.detail}</p>
                <div className="rss-os-points">
                  {service.highlights.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <span className="rss-os-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}