import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms of Use",
  description: "The terms for using the Azuma Solutions website. Content here is general information; services are provided only under a signed engagement letter.",
  path: "/terms",
  image: "/og/terms.jpg",
});

export default function TermsPage() {
  return (
    <LegalPage
      image="/photos/legal-terms.jpg"
      imageAlt="A person signing a document with a pen"
      title="Terms of use"
      crumb="Terms"
      updated="November 22, 2026"
      sections={[
        { h: "Using this site", p: [`By using ${SITE.url} you agree to these terms. If you don't agree, please don't use the site.`] },
        { h: "Information only", p: ["Content on this site is general information. It isn't tax, legal or financial advice for your situation."] },
        { h: "No client relationship", p: ["Using this site or contacting us doesn't create a client relationship. Our services are provided only under a signed engagement letter that sets out the scope and fees."] },
        { h: "Content and images", p: [`Text, logos and graphics on this site belong to ${SITE.legalName}. Some photographs are used under the Unsplash License.`] },
        { h: "Links", p: ["We link to other websites for convenience. We aren't responsible for their content or practices."] },
        { h: "No warranties", p: ["This site is provided \"as is\" without warranties of any kind, to the extent the law allows."] },
        { h: "Limitation of liability", p: [`To the extent the law allows, ${SITE.legalName} isn't liable for any loss arising from your use of this site or reliance on its content.`] },
        { h: "Governing law", p: [`These terms are governed by U.S. law and the laws of the state where ${SITE.legalName} is organized.`] },
        { h: "Contact", p: [`Questions about these terms: ${SITE.email}.`] },
      ]}
    />
  );
}
