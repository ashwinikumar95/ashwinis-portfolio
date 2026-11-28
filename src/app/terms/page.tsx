import Link from "next/link";
import { site } from "@/lib/site";

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <Link href="/" className="caption-2 text-muted hover:text-white">
        ← Home
      </Link>
      <h1 className="heading-4 mt-6 text-white">Terms</h1>
      <div className="body-3 mt-6 space-y-4 text-muted">
        <p>
          Packages listed on this site are starting points. Final scope, price, and timeline are
          agreed in writing before work begins.
        </p>
        <p>
          A 50% advance is required to start. The remaining balance is due on delivery against the
          agreed scope. One revision round is included unless a written agreement says otherwise.
        </p>
        <p>
          Contact:{" "}
          <a className="text-white underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      </div>
    </main>
  );
}
