import Link from "next/link";
import type { ReactNode } from "react";

export default function StoryGeniePolicyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <nav aria-label="StoryGenie policies" className="container">
        <ul>
          <li><Link href="/storygenie/privacy">StoryGenie Privacy Policy</Link></li>
          <li><Link href="/storygenie/terms">StoryGenie Terms of Service</Link></li>
          <li><Link href="/storygenie/delete-account">Request StoryGenie account deletion</Link></li>
        </ul>
      </nav>
    </>
  );
}
