import { ArrowUpRight, BookOpen, Flag, Github, Terminal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const professionalInterests = [
  'Information Security',
  'Vulnerability Analysis',
  'Malware & System Defense',
  'C++ / Python & CTF',
];

const personalInterests = [
  { label: 'CTF Challenges', icon: Flag },
  { label: 'Scientific Research', icon: BookOpen },
  { label: 'Web & Security Labs', icon: Terminal },
];

export function TrangIntroduction() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about-26162134"
      aria-labelledby="trang-introduction-heading"
      className="scroll-mt-16 bg-surface-light py-12 text-ink sm:py-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:py-6"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="grid grid-cols-1 items-start gap-8 md:grid-cols-3 md:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:items-center xl:grid-cols-[clamp(280px,46svh,400px)_minmax(0,1fr)]"
        >
          <figure className="w-full max-w-xs md:max-w-none">
            <div className="group relative aspect-[3/4] border border-border-light bg-surface-light">
              <img
                src={`${import.meta.env.BASE_URL}images/phtrang.jpg`}
                alt="Portrait of Trần Phương Trang, a first-year Information Security student at HCM-UTE"
                width={1024}
                height={1536}
                className="h-full w-full object-cover object-top"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-6 w-6 border-t-2 border-l-2 border-accent-primary opacity-75 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -right-px h-6 w-6 border-t-2 border-r-2 border-ink opacity-75 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px h-6 w-6 border-b-2 border-l-2 border-ink opacity-75 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-px -bottom-px h-6 w-6 border-r-2 border-b-2 border-accent-primary opacity-75 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-ink-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary"
              />
              FASTLEARNING / 2026
            </figcaption>
          </figure>

          <div className="min-w-0 md:col-span-2 lg:col-span-1">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent-secondary">
              MEMBER / 26162134
            </p>
            <p className="mt-5 font-mono text-xs font-medium tracking-[0.2em] text-ink-muted lg:mt-3">
              HELLO, I'M
            </p>
            <h2
              id="trang-introduction-heading"
              className="mt-2 font-display text-4xl leading-tight font-bold tracking-[-0.03em] sm:text-5xl xl:text-[clamp(3rem,7svh,3.75rem)]"
            >
              Trần Phương Trang
            </h2>
            <p className="mt-4 font-display text-lg leading-relaxed font-medium sm:text-xl lg:mt-2 lg:text-lg xl:text-[clamp(1.125rem,2.4svh,1.25rem)]">
              First-year Information Security Student · Team Leader
            </p>

            <div className="mt-6 max-w-prose space-y-4 border-t border-border-light pt-6 text-sm leading-relaxed text-ink-muted sm:text-base lg:mt-4 lg:max-w-none lg:space-y-3 lg:pt-4 lg:text-sm lg:leading-6 xl:text-[clamp(0.875rem,1.9svh,1rem)] xl:leading-[1.65]">
              <p>
                I am a first-year student majoring in Information Security at Ho
                Chi Minh City University of Technology and Engineering
                (HCM-UTE), passionate about cybersecurity, system defense, and
                collaborative software development.
              </p>
              <p>
                While studying, I am building a solid foundation in C++ and
                Python programming and exploring vulnerability scanning, malware
                analysis, and system defense to discover the specialization that
                fits me best. I enjoy hands-on practice and learning alongside
                my teammates at HCM-UTE Developer Student Club.
              </p>
              <p>
                My goal in the near future is to actively participate in
                freshman scientific research and form a dedicated team to
                compete in Capture The Flag (CTF) competitions, continuously
                sharpening my problem-solving mindset and technical skills.
              </p>
            </div>

            <div className="mt-6 space-y-4 lg:mt-4 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
              <div>
                <h3
                  id="trang-professional-interests"
                  className="font-mono text-xs font-medium tracking-[0.16em] text-ink-muted"
                >
                  PROFESSIONAL INTERESTS
                </h3>
                <ul
                  aria-labelledby="trang-professional-interests"
                  className="mt-2 flex flex-wrap gap-2"
                >
                  {professionalInterests.map((interest) => (
                    <li
                      key={interest}
                      className="border border-border-light bg-surface-light-muted px-3 py-1.5 font-mono text-xs leading-relaxed lg:px-2 lg:py-1 lg:text-[11px] xl:text-[clamp(0.6875rem,1.5svh,0.75rem)]"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3
                  id="trang-personal-interests"
                  className="font-mono text-xs font-medium tracking-[0.16em] text-ink-muted"
                >
                  PERSONAL INTERESTS
                </h3>
                <ul
                  aria-labelledby="trang-personal-interests"
                  className="mt-2 flex flex-wrap gap-2"
                >
                  {personalInterests.map(({ label, icon: Icon }) => (
                    <li
                      key={label}
                      className="inline-flex items-center gap-2 border border-border-light bg-surface-light-muted px-3 py-1.5 font-mono text-xs leading-relaxed lg:px-2 lg:py-1 lg:text-[11px] xl:text-[clamp(0.6875rem,1.5svh,0.75rem)]"
                    >
                      <Icon
                        size={14}
                        className="shrink-0 text-ink-muted"
                        aria-hidden="true"
                      />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-col items-start gap-3 border-t border-border-light pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:mt-3">
              <p className="relative grid grid-cols-[8px_1fr] items-center gap-x-3 font-display text-base leading-[1.5] font-medium sm:text-lg">
                <span
                  aria-hidden="true"
                  className="absolute top-[0.75em] bottom-[0.75em] left-[3.25px] w-[1.5px] bg-border-light"
                />
                <span
                  aria-hidden="true"
                  className="relative h-2 w-2 rounded-full border-[1.5px] border-ink bg-surface-light"
                />
                <span className="text-ink">Always exploring.</span>
                <span
                  aria-hidden="true"
                  className="relative h-2 w-2 rounded-full bg-accent-primary"
                />
                <span className="text-[color:color-mix(in_srgb,var(--color-accent-secondary)_95%,var(--color-ink))]">
                  Always securing.
                </span>
              </p>
              <a
                href="https://github.com/tranphuongtrang0611dl-eng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-mono text-sm font-semibold underline decoration-border-light underline-offset-4 transition-colors hover:text-accent-secondary motion-reduce:transition-none"
              >
                <Github size={18} aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}