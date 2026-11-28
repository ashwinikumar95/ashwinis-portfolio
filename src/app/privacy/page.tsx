import Link from "next/link";
import { site } from "@/lib/site";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <Link href="/" className="caption-2 text-muted hover:text-white">
        ← Home
      </Link>
      <h1 className="heading-4 mt-6 text-white">Privacy</h1>
      <div className="body-3 mt-6 space-y-4 text-muted">
        <p>
          This is a personal freelance portfolio for {site.displayName}. Contact forms and WhatsApp
          chats are handled directly between you and {site.displayName}.
        </p>
        <p>
          If you email or message about a project, that information is used only to reply and
          deliver the work. It is not sold or shared for advertising.
        </p>
        <p>
          Questions:{" "}
          <a className="text-white underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      </div>
    </main>
  );
}
