import Link from "next/link";
import { ProductIdentity } from "@/components/product-identity";
import type { AppEntry } from "@/lib/apps";
export function AppStatusBadge({ app }: { app: AppEntry }) { return <p className="app-status"><span aria-hidden="true" />{app.statusLabel}</p>; }
export function AppCard({ app }: { app: AppEntry }) {
 return <article className={"product-card product-card-"+app.slug+" coordinated-product-card"}><div className="product-card-art"><ProductIdentity slug={app.slug as "fitzo" | "lumitale" | "noorlife"} /></div><div className="product-card-copy"><div className="product-card-heading"><h2><Link href={app.href}>{app.name}</Link></h2><span aria-hidden="true" className="product-card-arrow">↗</span></div><p className="product-category">{app.category}</p><p className="product-summary">{app.summary}</p><AppStatusBadge app={app} /><Link href={app.href} className="text-link">Discover {app.name}<span aria-hidden="true">→</span></Link></div></article>;
}
