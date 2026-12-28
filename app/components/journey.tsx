import Link from 'next/link'
import { localizePath, type Dictionary, type Lang } from '@/lib/i18n'

function Journey({
  lang,
  t,
  common,
}: {
  lang: Lang
  t: Dictionary['home']['journey']
  common: Dictionary['common']
}) {
  return (
    <>
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
            <div className="rounded-3xl bg-gradient-to-r from-[#013BB6] to-[#1759e9] p-8 sm:p-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.title}
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-white/80">
                {t.body}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://westcaplending.loanzify.io/register/raybere-corado"
                  className="rounded-full bg-white px-8 py-3.5 font-semibold text-[#013BB6] transition-all hover:scale-105 hover:bg-[white]/90"
                >
                  {common.applyNow}
                </Link>
                <Link
                  href={localizePath("/loan-programs", lang)}
                  className="rounded-full bg-white/10 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  {common.viewLoanPrograms}
                </Link>
              </div>
            </div>
          </section></>
  )
}

export default Journey
