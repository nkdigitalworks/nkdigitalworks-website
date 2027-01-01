import type { Metadata } from "next";

import { LegalBody, LegalSection, PageHero } from "@/components/ui/page-shell";

export const metadata: Metadata = {
  title: "StoryGenie Privacy Policy",
  alternates: { canonical: "/storygenie/privacy" },
};

export default function StoryGeniePrivacyPage() {
  return (
    <>
      <PageHero eyebrow="StoryGenie" title="Privacy Policy" lede="How StoryGenie handles information in the Android app and when you contact support." />
      <LegalBody contactHref="mailto:storygenie@nkdigitalworks.com">
        <LegalSection heading="Who operates StoryGenie">
          <p>NK DIGITALWORKS (FZE), licence 20622, Block C-C01-380, Sharjah Research Technology &amp; Innovation Park (SRTIP), Sharjah, United Arab Emirates, operates StoryGenie. Contact <a href="mailto:storygenie@nkdigitalworks.com">storygenie@nkdigitalworks.com</a> for privacy questions.</p>
        </LegalSection>
        <LegalSection heading="Reading and listening offline">
          <p>You can open the app, read the included stories and play included audio tales offline without an account. Those activities do not send your reading or listening activity to us.</p>
        </LegalSection>
        <LegalSection heading="Connected features">
          <p>If connected features become available, a parent or legal guardian will manage the account. Limits on connected features depend on access granted to that account. Before collecting child information for those features, StoryGenie will explain what it needs and require verified caregiver permission.</p>
          <p>When enabled, connected accounts and family content use Supabase. Automated story and illustration generation uses OpenAI. Narration synthesis uses Amazon Polly. These services receive information needed for the requested feature. Please keep names, contact details and other identifying information out of story prompts.</p>
        </LegalSection>
        <LegalSection heading="Support and privacy requests">
          <p>When you email support, we use your email address and message to respond and to handle your request. To withdraw caregiver permission, ask about your information or request removal, contact us at the address above. See <a href="/storygenie/delete-account">how to request account deletion</a>.</p>
        </LegalSection>
      </LegalBody>
    </>
  );
}
