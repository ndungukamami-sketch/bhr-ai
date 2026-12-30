import type { Metadata } from "next";
import { Logo } from "@/components/Mark";

export const metadata: Metadata = { title: "Page not found | BHR AI" };

export default function NotFound() {
  return (
    <>
      <header className="site-header">
        <Logo href="/" label="BHR AI, homepage" />
      </header>
      <main className="world words-left tone-white next">
        <picture className="scene">
          <source media="(max-width: 899px)" srcSet="/silk/404-m.webp" />
          <img src="/silk/404.webp" alt="" />
        </picture>
        <div className="words">
          <h1>Nothing under here.</h1>
          <p className="body">
            There is no page at this address. The work, the services and our contact details are all
            on the homepage.
          </p>
          <p className="actions">
            <a href="/" className="btn">
              Go to the homepage
            </a>
            <a href="/#contact" className="btn btn-line">
              Contact us
            </a>
          </p>
        </div>
      </main>
    </>
  );
}
