import type { ReactNode } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { inter, oswald } from "@/lib/fonts"

export function LegalDocument({ title, children }: { title: string; children: ReactNode }) {
  return <div className={inter.className}>
    <SiteHeader />
    <main className="mx-auto max-w-3xl px-4 py-16 md:py-20">
      <h1 className={`${oswald.className} text-center text-5xl font-bold tracking-wide text-[#1b306a] md:text-6xl`}>{title}</h1>
      <article className="mt-10 flex flex-col gap-4 leading-8 text-slate-700 [&_h2]:mt-5 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-[#1b306a] [&_a]:text-[#162B6F] [&_a]:underline [&_a]:underline-offset-2">{children}</article>
    </main>
    <SiteFooter />
  </div>
}
