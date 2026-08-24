import type { Metadata } from "next";
import AboutPageContent from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "About BVM | Enterprise Software Engineering Dubai",
  description:
    "BVM Tech Limited is an enterprise software engineering firm based in Dubai, building custom ERP, AI automation, CRM, and cloud platforms across the UAE and Middle East.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
