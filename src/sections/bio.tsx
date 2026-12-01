import type { CSSProperties } from "react"

import { CardStickers, HoloCard, WaxSeal } from "@/components/handmade"
import { LinkCard, SparkleIcon } from "@/components/site"
import { bio, links, shopLink } from "@/content"
import { asset } from "@/lib/asset"
import { site } from "@/site.config"

const step = (i: number) => ({ "--i": i }) as CSSProperties

/** A bio inteira: um photocard do clube, selado pelo lacre, com a loja em destaque e os canais. */
export function Bio() {
  return (
    <main
      id="conteudo"
      className="relative mx-auto flex min-h-svh w-full max-w-[28rem] flex-col justify-center px-3.5 py-7 sm:py-9"
    >
      <HoloCard>
        <article className="card px-5 pt-8 pb-6 sm:px-8 sm:pt-8">
          <div className="card-holo" aria-hidden />
          <div className="card-frame" aria-hidden />
          <CardStickers />

          <header className="flex flex-col items-center text-center">
            <p
              className="rise flex items-center gap-2 text-[0.66rem] font-bold tracking-[0.24em] text-tinta-suave uppercase sm:tracking-[0.3em]"
              style={step(0)}
            >
              <SparkleIcon className="size-2.5 text-vinho" />
              {bio.kicker}
              <SparkleIcon className="size-2.5 text-vinho" />
            </p>

            <WaxSeal className="mt-3 [--seal-size:9.5rem] sm:[--seal-size:9.25rem]" />

            <h1 className="rise -mt-1" style={step(1)}>
              <img
                src={asset("brand/logo-vinho.svg")}
                alt={site.name}
                width={1852}
                height={888}
                className="h-auto w-[15.5rem] sm:w-[15rem]"
              />
            </h1>

            <p
              className="rise mt-3 max-w-[16rem] text-[1.12rem] leading-snug font-medium text-balance text-tinta"
              style={step(2)}
            >
              {bio.tagline}
            </p>
          </header>

          <nav aria-labelledby="links-titulo" className="mt-6">
            <h2 id="links-titulo" className="sr-only">
              {bio.linksTitle}
            </h2>

            <p className="rise mb-2.5 text-center text-[0.9rem] leading-snug font-semibold text-tinta" style={step(3)}>
              <span className="inline-block">{bio.shipping[0]}</span>{" "}
              <span className="inline-block">{bio.shipping[1]}</span>
            </p>
            <div className="rise" style={step(4)}>
              <LinkCard link={shopLink} variant="shop" />
            </div>

            <ul className="mt-2.5 flex flex-col gap-2.5">
              {links.map((link, i) => (
                <li key={link.href} className="rise" style={step(5 + i)}>
                  <LinkCard link={link} />
                </li>
              ))}
            </ul>
          </nav>

          <footer className="rise mt-7 text-center" style={step(5 + links.length)}>
            <p className="flex items-center justify-center gap-2 text-[0.62rem] font-bold tracking-[0.2em] text-balance text-tinta-suave uppercase sm:tracking-[0.24em]">
              <SparkleIcon className="size-2.5 shrink-0 text-vinho" />
              {bio.signoff}
              <SparkleIcon className="size-2.5 shrink-0 text-vinho" />
            </p>
            <p className="mt-2 text-xs text-tinta-suave">
              © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.name}
            </p>
          </footer>
        </article>
      </HoloCard>
    </main>
  )
}
