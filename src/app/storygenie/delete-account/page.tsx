import type { Metadata } from "next";

import { LegalBody, LegalSection, PageHero } from "@/components/ui/page-shell";

const deletionEmail = "mailto:storygenie@nkdigitalworks.com?subject=Delete%20my%20StoryGenie%20account";

export const metadata: Metadata = {
  title: "Delete your StoryGenie account",
  alternates: { canonical: "/storygenie/delete-account" },
};

export default function StoryGenieDeleteAccountPage() {
  return (
    <>
      <PageHero eyebrow="StoryGenie" title="Delete your StoryGenie account" lede="You can request deletion of your StoryGenie account and associated data without opening the app." />
      <LegalBody contactHref={deletionEmail} contactLabel="Email a deletion request">
        <LegalSection heading="Request deletion by email">
          <p><a href={deletionEmail}>Email StoryGenie to request account deletion.</a> Send the request from the email address associated with your account, or tell support if you no longer have access to that address. We may ask you to verify account ownership before processing the request.</p>
          <p>Use <strong>storygenie@nkdigitalworks.com</strong> if your email app does not open. Please keep passwords, verification codes and children’s details out of the message.</p>
        </LegalSection>
        <LegalSection heading="What deletion covers">
          <p>We delete the account and associated family profiles and generated library data held in the active service. Limited records may remain as necessary for security or legal obligations. Support can explain what applies to your request. If you use only the offline library and have never created an account, there is no StoryGenie account to delete.</p>
        </LegalSection>
      </LegalBody>
    </>
  );
}
