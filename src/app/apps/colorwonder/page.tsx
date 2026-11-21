import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppStatusBadge } from "@/components/apps/app-card";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/section";
import { appBySlug } from "@/lib/apps";
import { colorwonderCollections, colorwonderFeatures, colorwonderSupport } from "@/lib/colorwonder";
import { baseOpenGraph } from "@/lib/site";

const app = appBySlug("colorwonder");
const preview = app.cardArtwork ?? app.artwork;
const description = "Explore ColorWonder: 365 colouring pictures, six collections, three detail levels and parent-controlled artwork sharing. Public download coming soon.";
export const metadata: Metadata = {
  title: "ColorWonder", description,
  alternates: { canonical: app.href },
  openGraph: { ...baseOpenGraph, title: "ColorWonder — Colour. Paint. Create.", description, url: app.href, images: [{ url: app.artwork.src, width: app.artwork.width, height: app.artwork.height, alt: app.artwork.alt }] },
  twitter: { card: "summary_large_image", title: "ColorWonder — Colour. Paint. Create.", description },
};

export default function ColorWonderPage() {
  return <>
    <section className="colorwonder-hero">
      <Container><div className="colorwonder-hero-grid">
        <div><Eyebrow>A creative studio from NK Digitalworks</Eyebrow><h1>ColorWonder</h1><p className="colorwonder-tagline">Colour. Paint. <span>Create.</span></p>
          <p className="colorwonder-intro">A calm colouring space for young artists. Explore 365 pictures, choose your detail level, discover picture-matched shades and build a collection of your own saved artwork.</p>
          <AppStatusBadge app={app} /><p className="preview-disclaimer">ColorWonder is in pre-release testing and is not yet available for public download. Features may change before launch.</p>
          <div className="product-actions"><ButtonLink href="#features" arrow>Explore the studio</ButtonLink><ButtonLink href="#colorwonder-support" variant="secondary">Support</ButtonLink><ButtonLink href={colorwonderSupport.privacyHref} variant="secondary">Privacy notice</ButtonLink></div>
        </div>
        <figure className="colorwonder-preview"><Image src={preview.src} width={preview.width} height={preview.height} alt={preview.alt} sizes="(min-width: 900px) 290px, 240px" priority /><figcaption>ColorWonder branding illustration · Coming soon</figcaption></figure>
      </div></Container>
    </section>
    <section id="features" className="theme-section">
      <Container>
        <div className="colorwonder-first-look"><div><Eyebrow>A world of imagination</Eyebrow><h2>Little artists.<br /><span className="theme-gradient">Wonderful possibilities.</span></h2><p>Choose an avatar, a nickname and an age range, then find a picture that sparks your imagination. Simple, Detailed and Advanced levels let you choose how much detail to colour.</p><p>{colorwonderCollections.join(" · ")}</p><p>The illustration shows ColorWonder’s themes; it is not an app screenshot.</p></div><Image src={app.artwork.src} width={app.artwork.width} height={app.artwork.height} alt={app.artwork.alt} sizes="(min-width: 900px) 650px, calc(100vw - 48px)" /></div>
        <div className="colorwonder-preview-grid">{colorwonderFeatures.map((feature, index) => <article key={feature.title} className="theme-panel"><span>{String(index + 1).padStart(2, "0")}</span><h3>{feature.title}</h3><p>{feature.copy}</p></article>)}</div>
        <div className="launch-preview-notice"><span className="launch-preview-dot" aria-hidden="true" /><div><strong>Public download coming soon.</strong><p>This website does not offer a download or accept purchases. We will add release details here when ColorWonder is ready.</p></div></div>
      </Container>
    </section>
    <section className="theme-section" aria-labelledby="colorwonder-family-heading"><Container>
      <div className="theme-panel colorwonder-family-panel"><Eyebrow>For parents</Eyebrow><h2 id="colorwonder-family-heading">A little help for your young artist.</h2><p>Open For parents on Home to reach Safety settings and Help &amp; privacy. The parent area uses a simple addition check; it is not identity or age verification.</p><p>Artist profiles and paintings are stored on the device. Sharing stays off unless a parent enables it, and every sharing request needs a new parent check. The shared image excludes the artist’s nickname, age range and custom picture title.</p><p>The current app has no advertising or analytics integration. Subscription screens remain informational previews.</p><Link href={colorwonderSupport.privacyHref} className="text-link">Read ColorWonder’s privacy notice →</Link></div>
    </Container></section>
    <section id="colorwonder-support" className="theme-section contact-banner-section"><Container><div className="contact-banner">
      <div><Eyebrow>ColorWonder support</Eyebrow><h2>Questions about<br /><span className="theme-gradient">your creative studio?</span></h2><p>Parents and guardians can contact NK Digitalworks for ColorWonder support or privacy questions. Please avoid including children’s identifying information or sensitive documents.</p></div>
      <div className="contact-banner-actions"><ButtonLink href={colorwonderSupport.mailto} size="lg" arrow>Email ColorWonder Support</ButtonLink><a href={colorwonderSupport.mailto}>{colorwonderSupport.email}</a><Link href={colorwonderSupport.privacyHref} className="text-link">ColorWonder privacy notice →</Link><Link href="/apps" className="text-link">Explore all apps →</Link></div>
    </div></Container></section>
  </>;
}
