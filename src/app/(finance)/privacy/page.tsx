import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Azuma Solutions collects, uses and protects the information you share with us, including tax return information, and the choices you have.",
  path: "/privacy",
  image: "/og/privacy.jpg",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      image="/photos/legal-privacy.jpg"
      imageAlt="A gold padlock on a laptop keyboard beside bank cards"
      title="Privacy policy"
      crumb="Privacy"
      updated="November 22, 2026"
      sections={[
        { h: "Who we are", p: [`${SITE.legalName} ("Azuma", "we") runs ${SITE.url}. Questions about this policy: ${SITE.email}.`] },
        { h: "What we collect", p: ["Information you send us: your name, email, phone number, the service you're interested in and your message when you use our consultation form, and anything you share with us by email, phone or WhatsApp."] },
        { h: "How we use it", p: ["To reply to you, arrange consultations, provide the services you ask for, and keep the records the law requires."] },
        { h: "Tax return information", p: ["We use and disclose tax return information only as permitted by Section 7216 of the Internal Revenue Code, and we ask for your written consent wherever that law requires it."] },
        { h: "Sharing", p: ["We don't sell your personal information or share it for targeted advertising. We share it only with service providers that help us run this website and handle messages (such as website hosting and form processing), or when the law requires it."] },
        { h: "How we protect it", p: ["We use administrative, technical and physical safeguards to protect client information, and limit access to the people who need it to do the work."] },
        { h: "Cookies and analytics", p: ["This site doesn't use advertising cookies. If we add analytics, we'll update this policy first."] },
        { h: "Your choices", p: [`You can ask us to access, correct or delete the information we hold about you by emailing ${SITE.email}. Some records must be kept for a period required by law.`] },
        { h: "State privacy rights", p: ["Depending on where you live (for example, California), you may have additional rights over your personal information. To use them, email us and we'll respond within the time the law allows. We won't treat you differently for using these rights."] },
        { h: "Children", p: ["This site isn't directed to children under 13, and we don't knowingly collect their personal information."] },
        { h: "Changes", p: ["We'll post any changes to this policy on this page with a new date."] },
      ]}
    />
  );
}
