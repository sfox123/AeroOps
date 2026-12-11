import LegalPage, { legalMetadata } from "@/components/LegalPage";

export const metadata = legalMetadata("intellectual-property");

export default function Page() {
  return <LegalPage slug="intellectual-property" />;
}
