import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/site/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Disclaimer",
  description: "Content on the Azuma Solutions website, including Insights articles, is general information only. It isn't tax, legal or financial advice.",
  path: "/disclaimer",
  image: "/og/disclaimer.jpg",
});

export default function DisclaimerPage() {
  return (
    <LegalPage
      image="/photos/legal-disclaimer.jpg"
      imageAlt="A calculator and a pen resting on handwritten figures"
      title="Disclaimer"
      crumb="Disclaimer"
      updated="November 22, 2026"
      sections={[
        { h: "General information", p: ["The information on this website, including articles in Insights, is general and for information only. It isn't tax, legal or financial advice for your situation."] },
        { h: "Get advice for your situation", p: ["Tax rules change and every situation is different. Speak to a qualified professional before acting on anything you read here. Book a consultation and we'll look at your circumstances."] },
        { h: "Federal and state rules", p: ["Tax figures, limits and deadlines mentioned on this site are for the tax year stated and can change with new IRS guidance or legislation. State rules vary."] },
        // CONFIRM: true only if neither Azuma nor its Chicago partner is a licensed CPA firm.
        { h: "Our services", p: ["We provide services only under a signed engagement letter. We don't issue audit, review or other attest reports; those come from licensed CPA firms."] },
        { h: "No guarantee", p: ["We work to keep this site accurate and up to date, but we can't guarantee that every page reflects the latest rules at all times."] },
      ]}
    />
  );
}
