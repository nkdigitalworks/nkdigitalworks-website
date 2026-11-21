import type { Metadata } from "next";
import Link from "next/link";
import { LegalBody, LegalSection, PageHero } from "@/components/ui/page-shell";
import { colorwonderSupport } from "@/lib/colorwonder";
import { baseOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "ColorWonder Privacy Notice",
  description: "How NK Digitalworks handles artist profiles, artwork sharing and support information in ColorWonder.",
  alternates: { canonical: "/colorwonder/privacy" },
  openGraph: { ...baseOpenGraph, title: "ColorWonder Privacy Notice — NK Digitalworks", description: "ColorWonder artist profiles, saved pictures, sharing and support privacy.", url: "/colorwonder/privacy" },
};

export default function ColorWonderPrivacyPage() {
  return <>
    <PageHero eyebrow="Effective 21 November 2026 · ColorWonder" title="ColorWonder Privacy Notice"
      lede="How NK Digitalworks handles information in the Android app with bundled pictures and optional artwork sharing." />
    <LegalBody contactHref={colorwonderSupport.mailto} contactLabel="ColorWonder Support">
        <LegalSection heading={"Who we are"}>
          <p>{"ColorWonder is a coloring app provided by NK Digitalworks. Parents and guardians can contact us about support or privacy at colorwonder@nkdigitalworks.com."}</p>
        </LegalSection>
        <LegalSection heading={"Artist profiles and paintings"}>
          <p>{"ColorWonder stores artist nicknames, selected age ranges, avatars, interests, favorite pictures, painting progress, saved artwork, completion and badge progress, and app preferences in the app's storage on your device. These details let artists continue their pictures and keep their creative spaces separate. Please choose a nickname rather than a child's full name."}</p>
          <p>{"The current bundled-picture version does not send these artist profiles or paintings to NK Digitalworks for storage. There is no ColorWonder online account or cloud backup of your paintings. Your device or operating-system backup and transfer services may separately copy app data according to your device settings."}</p>
        </LegalSection>
        <LegalSection heading={"Sharing a picture"}>
          <p>{"Artwork sharing is off by default. A parent can enable it in Safety settings. Each sharing request requires a new addition check. This check helps separate the parent area from coloring activities; it does not verify anyone's identity or age."}</p>
          <p>{"When you share a finished painting, ColorWonder creates a PNG copy with a small NK Digitalworks mark outside the artwork. The copy does not include the artist's nickname, age range, profile details, custom painting title or internal identifiers. The original painting remains unchanged. The app opens your device's share menu so you can choose where to send the copy. The service you choose handles it under its own privacy practices. ColorWonder does not automatically publish the image."}</p>
          <p>{"A temporary image may remain in the app cache until the cache is cleared. Copies you save or send elsewhere are controlled separately from ColorWonder."}</p>
        </LegalSection>
        <LegalSection heading={"Support messages"}>
          <p>{"If you email us, we receive your email address, your message and any attachments you choose to include. We use them to respond to your request. Support email is handled through our GoDaddy Microsoft 365 email service. Please have a parent or guardian contact us and avoid sending children's identifying information or sensitive documents."}</p>
          <p>{"We normally delete closed support conversations after 90 days, unless a longer period is needed for an unresolved issue or a legal obligation. Email-provider recovery copies may remain for a separate period under the provider's service settings."}</p>
        </LegalSection>
        <LegalSection heading={"Advertising and analytics"}>
          <p>{"The current app does not integrate advertising, behavioral tracking, third-party analytics or a crash-reporting service. It does not request access to your contacts, camera, microphone or precise location for coloring."}</p>
        </LegalSection>
        <LegalSection heading={"Your choices and deletion"}>
          <p>{"You can leave artwork sharing turned off, stop using the app, or remove its local data through your Android device's app-storage settings. Clearing app storage removes all local artist profiles, paintings and preferences; ColorWonder has no online copy from which to restore them. Device backups and copies already shared elsewhere must be managed separately through the relevant device or service settings."}</p>
          <p>{"Contact colorwonder@nkdigitalworks.com to ask about support messages you sent us or request their deletion. NK Digitalworks cannot remotely retrieve or delete the paintings stored only on your device."}</p>
        </LegalSection>
        <LegalSection heading={"Purchases and future features"}>
          <p>{"Purchases and subscriber cloud downloads are not active in this version. Subscription pages are informational previews. We will update this notice to explain any additional information handling before enabling those features."}</p>
        </LegalSection>
        <LegalSection heading={"Changes to this notice"}>
          <p>{"We will update the published notice when our information practices change and show its effective date. Contact us if you have questions about this notice or ColorWonder's handling of information."}</p>
        </LegalSection>
      <div className="legal-section-copy">
        <p><a className="text-link" href="mailto:colorwonder@nkdigitalworks.com">Contact ColorWonder Support</a></p>
        <p><Link className="text-link" href="/apps/colorwonder">Back to ColorWonder</Link></p>
        <p><Link className="text-link" href="/privacy">Company website privacy policy</Link></p>
      </div>
    </LegalBody>
  </>;
}
