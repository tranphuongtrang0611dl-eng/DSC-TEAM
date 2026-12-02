import { ThanhIntroduction } from '../components/about/ThanhIntroduction';

export function AboutPage() {
  return (
    <>
      <section className="flex min-h-[34vh] items-end bg-bg-deep pt-14 pb-10 text-text-primary sm:min-h-[36vh] sm:pb-12">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-accent-primary uppercase">
            01 / About Us
          </p>
          <h1 className="mt-3 font-display text-4xl leading-none font-bold tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            About Us
          </h1>
          <p className="mt-4 font-mono text-xs tracking-wider text-text-secondary uppercase">
            fastlearning · Our story and Study Jam journey
          </p>
        </div>
      </section>
      <ThanhIntroduction />
    </>
  );
}
