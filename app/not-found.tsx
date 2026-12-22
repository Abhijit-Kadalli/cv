import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found, Abhijit Kadalli",
};

export default function NotFound() {
  return (
    <main id="main">
      <section className="section">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker">404</p>
            <h2>Page not found</h2>
          </header>
          <p>This page does not exist.</p>
          <p>
            <Link href="/">Return to the home page</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
