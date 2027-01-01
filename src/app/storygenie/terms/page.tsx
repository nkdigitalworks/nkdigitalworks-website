import type { Metadata } from "next";

import { LegalBody, LegalSection, PageHero } from "@/components/ui/page-shell";

export const metadata: Metadata = {
  title: "StoryGenie Terms of Service",
  alternates: { canonical: "/storygenie/terms" },
};

export default function StoryGenieTermsPage() {
  return (
    <>
      <PageHero eyebrow="StoryGenie" title="Terms of Service" lede="These terms apply to the StoryGenie Android app provided by NK DIGITALWORKS (FZE)." />
      <LegalBody contactHref="mailto:storygenie@nkdigitalworks.com">
        <LegalSection heading="Using StoryGenie">
          <p>The included library offers illustrated stories and bundled audio for personal family use. If connected features are available, the parent or legal guardian manages the account and is responsible for supervising a child’s use. Keep passwords and verification codes private.</p>
        </LegalSection>
        <LegalSection heading="Generated content">
          <p>Generated stories, illustrations and narration are available only where the related feature is enabled. Automated checks can miss unsuitable or inaccurate content. Parents and guardians should review generated content before sharing it with children.</p>
        </LegalSection>
        <LegalSection heading="Plans and pricing">
          <p>Checkout is currently unavailable. If paid plans become available, Google Play will show the applicable price, billing period and renewal terms before purchase.</p>
        </LegalSection>
        <LegalSection heading="Support and consumer rights">
          <p>Contact <a href="mailto:storygenie@nkdigitalworks.com">storygenie@nkdigitalworks.com</a> for help. Nothing in these terms limits rights or remedies that applicable law gives you. The <a href="/storygenie/privacy">StoryGenie Privacy Policy</a> explains how we handle information.</p>
        </LegalSection>
      </LegalBody>
    </>
  );
}
