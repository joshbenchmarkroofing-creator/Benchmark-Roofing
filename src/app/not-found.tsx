import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="courses flex min-h-[80vh] items-center bg-ink text-white">
      <div className="container-x pt-24">
        <p className="eyebrow text-copper-light">404</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,6vw,5rem)]">This page blew off the roof.</h1>
        <p className="mt-6 max-w-lg text-lg text-white/70">The page you're looking for doesn't exist or has moved.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg">Back to home</ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="outline-light">Get a free estimate</ButtonLink>
        </div>
      </div>
    </section>
  );
}
