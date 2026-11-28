import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[100svh] max-w-3xl flex-col justify-center px-4 py-16 sm:px-6">
      <p className="caption-4 text-muted">404</p>
      <h1 className="heading-4 mt-3 text-white">Page not found</h1>
      <p className="body-3 mt-4 max-w-lg text-muted">
        That link does not exist on {site.brand}. Head back to the home page to see packages and
        contact options.
      </p>
      <Link
        href="/"
        className="button-md mt-8 inline-flex w-fit rounded-lg bg-white px-3 py-2 text-black transition duration-300 ease-out-soft hover:bg-white/90"
      >
        Back to home
      </Link>
    </main>
  );
}
