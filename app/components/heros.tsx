import Image from "next/image";
import Link from "next/link";

const heroPoints = [
  "Let us partner with you in purchasing your first home. We can work with your existing realtor or recommend one.",
  "Whether it’s paying off debt or performing home improvements, leverage the equity in your home to achieve your goals.",
  "We make it look easy!",
];

const steps = [
  {
    n: "01",
    t: "Get a PreQual Letter",
    d: "We help determine your budget and how much you can afford.",
  },
  {
    n: "02",
    t: "Choose Your Home",
    d: "Finding your dream home has never been so easy.",
  },
  {
    n: "03",
    t: "Win the Offer",
    d: "Get into a contract and we work our magic from there.",
  },
  {
    n: "04",
    t: "Close in No Time",
    d: "We will get you the keys to your dream home in no time.",
  },
];

function Heros() {
  return (
    <section className="relative overflow-hidden border-b bg-[#013BB6]">
      {/* Background image + overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/mb.png"
          alt="Business funding background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#013BB6]/95 via-[#013BB6]/85 to-[#0b4bd6]/70" />
      </div>

      {/* Top consult strip */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 pt-6 text-white lg:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
          Ray Corado
        </span>
        <a
          href="tel:+19726083563"
          className="text-xs font-semibold tracking-wide text-white/90 hover:text-white"
        >
          Free Consultation · +1 (972) 608-3563
        </a>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-10 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: Text */}
          <div className="max-w-xl">
            <h1 className="text-3xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-6xl">
              Restoring Hope in Homeownership
            </h1>

            {/* Ray Corado's 3 hero blurbs */}
            <ul className="mt-6 space-y-3 text-base leading-relaxed text-white/90 sm:text-lg">
              {heroPoints.map((point, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#7fb0ff]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm leading-relaxed text-white/80">
              <span className="font-semibold text-[#7fb0ff]">
                State Licenses: MD, VA, DC, PA, FL, &amp; WV
              </span>
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/loan-programs"
                className="rounded-md bg-white px-8 py-4 text-sm font-bold uppercase tracking-wide text-[#013BB6] shadow-lg transition-all hover:scale-105 hover:bg-white/90"
              >
                View Loan Types
              </Link>
              <Link
                href="/contact"
                className="flex items-center gap-2 rounded-md border border-white/40 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white transition-all hover:scale-105 hover:bg-white/10"
              >
                Begin Application <span aria-hidden>&rarr;</span>
              </Link>
            </div>

            <p className="mt-6 text-xs text-white/60">
              ** Conditions apply. Please consult your loan officer for more
              details.
            </p>
          </div>

          {/* Right image */}
          <div className="relative mx-auto w-full max-w-sm aspect-[3/2] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20 lg:mx-0 lg:ml-auto lg:max-w-md">
            <Image
              src="/img/ray.png"
              alt="Ray Corado   "
              fill
              sizes="(max-width: 1024px) 100vw, 28rem"
              className="object-contain rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Heros;
