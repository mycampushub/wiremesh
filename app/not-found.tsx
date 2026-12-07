import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[88vh] flex-col items-center justify-center bg-ink px-6 text-center">
      <p className="eyebrow eyebrow--dark">404</p>
      <h1 className="display-2 mt-6 text-ivory">
        This room does <span className="serif-italic text-champagne">not</span> exist.
      </h1>
      <p className="mt-6 max-w-md text-[0.92rem] font-light leading-8 text-ivory/60">
        The page you are looking for was never drawn, or has been quietly
        re-composed elsewhere.
      </p>
      <Link href="/" className="btn btn-ghost mt-10">
        Return to the beginning
      </Link>
    </section>
  );
}
