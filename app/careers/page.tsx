import { PageHeader } from "@/src/components/ui/PageHeader";
import CareersClient from "@/src/components/careers/CareersClient";

export const metadata = {
  title: "Careers | Ranchi Security",
  description: "Join our team of ex-servicemen led security professionals. Send your CV to security.rsp@gmail.com or apply through our online form.",
};

export default function CareersPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Careers" }]}
        title="Careers"
        subtitle="Explore career opportunities with Ranchi Security."
      />
      <CareersClient />
    </>
  );
}