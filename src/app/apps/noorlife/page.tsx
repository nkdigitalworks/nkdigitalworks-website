import { CloserLookGallery } from "@/components/apps/closer-look-gallery";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container, Eyebrow } from "@/components/ui/section";
import { CompanyContact } from "@/components/sections/company-sections";
import { baseOpenGraph } from "@/lib/site";
const description = "NoorLife is a Muslim lifestyle app bringing faith, family, wellbeing and purpose together. A life in harmony — currently in development.";
export const metadata: Metadata = { title: "NoorLife — A Life in Harmony", description, alternates: { canonical: "/apps/noorlife" }, openGraph: { ...baseOpenGraph, title: "NoorLife — A Life in Harmony", description, url: "/apps/noorlife" } };
const features = [
 ["Faith & purpose", "A Muslim lifestyle experience designed to bring faith and everyday priorities closer together."],
 ["Family & wellbeing", "Family, wellbeing and purpose form part of NoorLife’s connected approach to everyday life."],
 ["Ask Noor", "A place for questions and useful app guidance, with an offline guide and answers you choose to keep locally. Online requests are sent when you choose Send."],
 ["Your choices, respected", "The current assistant has no automatic access to personal module records. Kept local entries can be reviewed, exported or cleared."],

];
export default function NoorLifePage() { return <><section className="unified-product-hero noor-splash-hero"><Container><Link className="product-back" href="/apps">← Our applications</Link><div className="unified-product-grid"><div><Eyebrow>Muslim lifestyle · In development</Eyebrow><h1>NoorLife</h1><p className="unified-product-tagline">A life in harmony.<br /><span>Faith, family, wellbeing<br />and purpose — together.</span></p><p className="unified-product-copy">A Muslim lifestyle app bringing faith, family, wellbeing and purpose together. Thoughtful tools and guidance support a more balanced, purposeful everyday life.</p><p className="app-status"><span aria-hidden="true" />In development · Sneak peek</p></div><figure className="noor-splash-preview"><Image src="/brand/products/noorlife-splash.png" alt="Current NoorLife splash screen with ivory parchment, jade and gold Islamic rosette, A life in harmony tagline and NoorLife companion" width={410} height={911} sizes="(min-width: 800px) 260px, 240px" preload /><figcaption>Current NoorLife splash screen</figcaption></figure></div></Container></section><CloserLookGallery product="NoorLife" slug="noorlife" /><section className="theme-section"><Container><Eyebrow>A first look</Eyebrow><h2>Designed around<br /><span className="theme-gradient">your choices.</span></h2><div className="unified-feature-grid">{features.map(([title,copy])=><article className="theme-panel" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div><p className="catalog-note">NoorLife is currently in development. This is a sneak peek; features and availability may change before release.</p></Container></section><CompanyContact /></>; }
