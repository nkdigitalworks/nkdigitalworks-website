import { CloserLookGallery } from "@/components/apps/closer-look-gallery";
import { FitzoIdentity } from "@/components/fitzo-identity";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/section";
import { baseOpenGraph, site } from "@/lib/site";
const description = "Meet Fitzo by NK Digitalworks: gym and fitness centre management SaaS bringing memberships, bookings, check-in and club operations together. In development.";
export const metadata: Metadata = {
  title: "Fitzo — Gym & Fitness Management SaaS", description,
  alternates: { canonical: "/apps/fitzo" },
  openGraph: { ...baseOpenGraph, title: "Fitzo by NK Digitalworks", description, url: "/apps/fitzo", images: [{ url: "/apps/fitzo/fitzo-champagne-lockup.png", width: 484, height: 633, alt: "Fitzo by NK Digitalworks" }] },
  twitter: { card: "summary_large_image", title: "Fitzo by NK Digitalworks", description, images: ["/apps/fitzo/fitzo-champagne-lockup.png"] },
};
const capabilities = [
  { number: "01", title: "Members & memberships", copy: "Member records, membership plans, renewals and walk-in enrolment. A connected foundation for the relationship between your club and its members.", tag: "People first" },
  { number: "02", title: "Classes & check-in", copy: "Class scheduling, bookings and waitlists, alongside reception workflows and member check-in. Designed around the rhythm of a working club.", tag: "Daily operations" },
  { number: "03", title: "Billing & reporting", copy: "Staff-recorded invoices and payments, billing history and operational reports. Clear records for the people running the business.", tag: "A clearer picture" },
  { number: "04", title: "Training & progress", copy: "Workout assignments, personal training packages and session bookings bring the member experience closer to the team behind it.", tag: "Beyond reception" },
  { number: "05", title: "Branches & teams", copy: "Owner and staff roles, branch-specific access and club settings support independent gyms and operators with multiple locations.", tag: "Room to grow" },
  { number: "06", title: "English & Arabic", copy: "Mobile and tablet experiences are being developed in both languages, with layouts that respect the way each language is read.", tag: "Built to belong" },
];
const roles = [
  ["For members", "More time for the workout.", "Membership details, class bookings, assigned workouts and check-in in one member experience."],
  ["For reception & staff", "Keep the day moving.", "Member lookup, walk-in enrolment, attendance and staff-recorded payments support the front desk."],
  ["For owners & managers", "See your club clearly.", "Branch reporting, team access and club settings bring the operational picture together."],
];
export default function FitzoPage() {
 return <div className="fitzo-page">
  <section className="fitzo-hero" aria-labelledby="fitzo-title"><Container>
   <div className="fitzo-hero-grid"><div className="fitzo-hero-copy">
    <Link className="fitzo-back" href="/apps">← Our applications</Link>
    <div className="fitzo-wordmark"><Image src="/apps/fitzo/fitzo-mark.svg" alt="" width={52} height={52} /><div><span>Fitzo</span><small>by NK Digitalworks</small></div></div>
    <p className="fitzo-eyebrow">Fitness management · SaaS</p>
    <h1 id="fitzo-title">Your club.<br />Your people.<br /><span>Better connected.</span></h1>
    <p className="fitzo-intro">From the first check-in to the next membership renewal. Fitzo brings the member experience and the everyday work of running a fitness club together.</p>
    <div className="fitzo-actions"><a className="fitzo-button" href={"mailto:" + site.email + "?subject=Fitzo%20enquiry"}>Enquire about Fitzo <span aria-hidden="true">↗</span></a><a href="#closer-look" className="fitzo-secondary">A closer look ↓</a></div>
    <p className="fitzo-status"><span aria-hidden="true" /> In development · A first look</p>
   </div><div className="fitzo-hero-visual"><Image className="fitzo-training" src="/apps/fitzo/training.png" alt="Two people training with dumbbells in a warmly lit fitness studio; concept artwork from the Fitzo project" width={1024} height={1536} sizes="(min-width: 1000px) 46vw, 100vw" preload /><div className="fitzo-visual-caption"><span>Made for the whole club.</span><p>Members. Teams. Owners.</p><small>Brand concept artwork</small></div></div></div>
  </Container></section>
  <div className="fitzo-context"><Container><div><span>Gym & fitness centre management</span><span>Independent & multi-branch clubs</span><span>English <b aria-hidden="true">/</b> <span lang="ar" dir="rtl">العربية</span></span></div></Container></div>
  <CloserLookGallery product="Fitzo" slug="fitzo" />
  <section className="fitzo-section" id="fitzo-capabilities"><Container><div className="fitzo-section-heading"><div><p className="fitzo-eyebrow">The experience taking shape</p><h2>One club. Many moving parts.<br /><span>A more considered way to manage them.</span></h2></div><p>Purposeful tools for the work behind every great fitness experience. Here is a look at the areas being developed in Fitzo.</p></div><div className="fitzo-capabilities">{capabilities.map(item=><article key={item.number}><div className="fitzo-feature-top"><span>{item.number}</span><small>{item.tag}</small></div><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></Container></section>
  <section className="fitzo-roles-section"><Container><p className="fitzo-eyebrow">Different roles. One connected experience.</p><h2>Built around the people<br /><span>who make your club.</span></h2><div className="fitzo-roles">{roles.map(([label,title,copy])=><article key={label}><p className="fitzo-role-label">{label}</p><h3>{title}</h3><p>{copy}</p></article>)}</div></Container></section>
  <section className="fitzo-closing"><Container><div className="fitzo-closing-grid"><div className="fitzo-closing-brand"><FitzoIdentity /></div><div><p className="fitzo-eyebrow">A new chapter from NK Digitalworks</p><h2>Thoughtful software.<br /><span>Stronger connections.</span></h2><p>Fitzo is currently in development. Public access, pricing and launch timing have not been announced. Features and designs may change before release.</p><a className="fitzo-button" href={"mailto:" + site.email + "?subject=Fitzo%20enquiry"}>Let’s talk about Fitzo <span aria-hidden="true">↗</span></a></div></div></Container></section>
 </div>;
}
