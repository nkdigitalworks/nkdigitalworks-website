import Image from "next/image";

const screens = {
  fitzo: [
    { file: "dashboard.jpg", title: "The club at a glance", copy: "A staff dashboard with illustrative membership, payment and attendance figures." },
    { file: "member.jpg", title: "A member’s everyday essentials", copy: "Membership details and club-entry tools in the member portal." },
  ],
  lumitale: [
    { file: "home.png", title: "A little bedtime magic", copy: "The new royal-themed home, with stories and family activities to explore." },
    { file: "library.png", title: "Their own story collection", copy: "A library of fictional review stories, ready to revisit together." },
    { file: "reader.png", title: "Step inside a story", copy: "An illustrated storybook reader with page navigation and listening controls." },
  ],
  noorlife: [
    { file: "home.png", title: "A calmer everyday rhythm", copy: "A demo home bringing prayer, habits and everyday priorities together." },
    { file: "faith.png", title: "Faith, close at hand", copy: "Prayer times and a first look at the faith experience." },
    { file: "planner.png", title: "Room for what matters", copy: "A clean planner view, ready for a more intentional day." },
  ],
} as const;

export function CloserLookGallery({ product, slug }: { product: string; slug: keyof typeof screens }) {
  const wide = slug === "fitzo";
  return <section id="closer-look" className={`closer-look gallery-${slug}`} aria-labelledby="closer-look-title">
    <div className="closer-look-inner">
      <div className="closer-look-heading"><div><p className="gallery-eyebrow">A closer look</p><h2 id="closer-look-title">Inside {product}.</h2></div><p>Real development screens. A first look at the experience taking shape.</p></div>
      <p className="gallery-disclosure">Demo data · In development · Designs and features may change before launch.</p>
      <div className={`gallery-grid${wide ? " gallery-wide" : ""}`}>
        {screens[slug].map((screen) => <figure key={screen.file} className="gallery-card">
          <a className="gallery-image" href={`/gallery/${slug}/${screen.file}`} target="_blank" rel="noopener noreferrer" aria-label={`View ${product}: ${screen.title}, full image in a new tab`}>
            <Image src={`/gallery/${slug}/${screen.file}`} alt={`${product} development screen: ${screen.copy}`} width={wide ? 1265 : 1080} height={wide ? 712 : 2400} sizes={wide ? "(min-width: 800px) 560px, 95vw" : "(min-width: 800px) 340px, 85vw"} />
            <span>View full screen <span aria-hidden="true">↗</span></span>
          </a>
          <figcaption><h3>{screen.title}</h3><p>{screen.copy}</p></figcaption>
        </figure>)}
      </div>
      <p className="gallery-footnote">{wide ? "Browser review build with fictional club and member records." : slug === "lumitale" ? "LumiTale Master Preview · Approved royal theme · Fictional stories and demo profiles." : "NoorLife review build · QA profile and sample or empty records."} Select a screen to inspect the complete image.</p>
    </div>
  </section>;
}
