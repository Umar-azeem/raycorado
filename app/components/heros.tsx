import Image from "next/image";
import Link from "next/link";


const APPLICATION_URL ="https://westcaplending.loanzify.io/register/raybere-corado";


const heroPoints = [
  "Buying your first home? We can work with your existing realtor or recommend one.",
  "Paying off debt or improving your home? We can help you evaluate options to use your home equity responsibly.",
  "From first homes to investment properties, we help you compare lending options with clear guidance.",
];

const steps = [
  {
    n: "01",
    t: "Get Pre-Qualified",
    d: "We help you understand your budget and the financing you may qualify for.",
  },
  {
    n: "02",
    t: "Choose Your Home",
    d: "Work with your realtor to find a home that fits your goals.",
  },
  {
    n: "03",
    t: "Make an Offer",
    d: "Once you're under contract, we guide you through the financing process.",
  },
  {
    n: "04",
    t: "Close",
    d: "We coordinate with all parties to keep your closing on track.",
  },
];

function Heros() {
  return (
    <section className="relative overflow-hidden border-b bg-[#013BB6]">
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/mb.png"
          alt="Mortgage broker and client reviewing home loan options"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#013BB6]/95 via-[#013BB6]/85 to-[#0b4bd6]/70" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 pt-8 text-white lg:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
          Ray Corado
        </span>
        <a
          href="tel:+19726083563"
          className="py-2 text-xs font-semibold tracking-wide text-white/90 hover:text-white"
        >
          Free Consultation · +1 (972) 608-3563
        </a>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-10 lg:px-8 lg:pb-24 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: Text */}
          <div className="max-w-xl">
            <h1 className="text-3xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-6xl">
              Mortgage Solutions Built Around Your Goals
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg">
              From your first home to your next investment property, Ray Corado
              helps you compare lending options with clear guidance, creative
              loan structuring, and more than 20 years of mortgage and banking
              experience.
            </p>

            <ul className="mt-6 space-y-3 text-base leading-relaxed text-white/90 sm:text-lg">
              {heroPoints.map((point, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#7fb0ff]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={APPLICATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-white px-8 py-4 text-sm font-bold uppercase tracking-wide text-[#013BB6] shadow-lg transition-all hover:scale-105 hover:bg-white/90"
              >
                Apply Now
              </a>
              <Link
                href="/contact"
                className="flex items-center gap-2 rounded-md border border-white/40 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white transition-all hover:scale-105 hover:bg-white/10"
              >
                Talk With Ray <span aria-hidden>&rarr;</span>
              </Link>
            </div>

            <p className="mt-6 text-xs text-white/60">
              All loans subject to credit approval, underwriting, and program
              availability. Equal Housing Opportunity.
            </p>
          </div>

          {/* Right image */}
          <div className="relative mx-auto w-full max-w-sm aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20 lg:mx-0 lg:ml-auto lg:max-w-md">
            <Image
              src="/img/ra.png"
              alt="Ray Corado, mortgage advisor"
              fill
              sizes="(max-width: 1024px) 120vw, 30rem"
              className="object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Heros;