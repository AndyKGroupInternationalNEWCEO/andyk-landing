import type { Metadata } from "next";
import CepAgencyCaseStudy from "@/components/CepAgencyCaseStudy";

export const metadata: Metadata = {
  title: "CEP Agency Hub | Case Study",
  description: "A dedicated digital operating system designed to unify artist management, bookings, client relationships and agency operations within one platform.",
  alternates: { canonical: "/case-studies/cep-agency-hub" },
  openGraph: {
    title: "CEP Agency Hub | Andy'K Group Case Study",
    description: "A dedicated digital operating system designed to unify artist agency operations.",
    url: "https://andykgroup.com/case-studies/cep-agency-hub",
  },
};

export default function CepAgencyCaseStudyPage() {
  return <CepAgencyCaseStudy />;
}
