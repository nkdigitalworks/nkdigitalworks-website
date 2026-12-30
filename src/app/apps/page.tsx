import type { Metadata } from "next";
import { AppCard } from "@/components/apps/app-card";
import { CompanyContact } from "@/components/sections/company-sections";
import { PageHero } from "@/components/ui/page-shell";
import { Container } from "@/components/ui/section";
import { apps } from "@/lib/apps";
import { baseOpenGraph } from "@/lib/site";
const description = "A sneak peek at Fitzo, LumiTale and NoorLife — mobile applications and fitness management SaaS from NK Digitalworks, currently in development.";
export const metadata: Metadata = { title: "Our Apps", description, alternates: { canonical: "/apps" }, openGraph: { ...baseOpenGraph, title: "Our Apps — NK Digitalworks", description, url: "/apps" }, twitter: { title: "Our Apps — NK Digitalworks", description } };
export default function AppsPage() {
  return <>
    <PageHero eyebrow="Our applications" title="Apps & SaaS. A first look at what’s next." lede="Meet Fitzo, LumiTale and NoorLife. Three distinct experiences, currently taking shape in our studio." />
    <section className="catalog-section"><Container><div className="launch-preview-notice"><span className="launch-preview-dot" aria-hidden="true" /><div><strong>Our products are in development. Explore the latest sneak peeks.</strong><p>This is an early preview. Features, artwork and screens may change before launch. Product access will be announced when each application is ready.</p></div></div><div className="catalog-heading"><span>Explore our applications</span><span>Designed & developed by NK Digitalworks</span></div><ul className="portfolio-grid">{apps.map((app) => <li key={app.slug}><AppCard app={app} /></li>)}</ul><p className="catalog-note">A sneak peek, not a download release. Follow each application’s page for a first look.</p></Container></section>
    <CompanyContact />
  </>;
}
