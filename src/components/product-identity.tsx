import Image from "next/image";
const identities = {
  fitzo: { src: "/apps/fitzo/fitzo-mark.svg", name: "Fitzo", line: "by NK Digitalworks" },
  lumitale: { src: "/brand/products/lumitale-approved-storybook.png", name: "LumiTale", line: "by NK Digitalworks" },
  "noorlife": { src: "/brand/products/noorlife-rosette.png", name: "NoorLife", line: "by NK Digitalworks" },
} as const;
export function ProductIdentity({ slug, compact = false }: { slug: keyof typeof identities; compact?: boolean }) {
 const identity = identities[slug];
 return <div className={"product-identity identity-"+slug+(compact?" identity-compact":"")}><Image src={identity.src} alt="" width={96} height={96} sizes="96px" /><div><strong>{identity.name}</strong><span>{identity.line}</span></div></div>;
}
