import type { CSSProperties } from "react"

import { SparkleIcon } from "@/components/site/link-icons"
import { asset } from "@/lib/asset"

type Chrome = { x: string; y: string; s: string; d: number; r: number; dur: number; delay: number }
type Spark = { x: string; y: string; s: number; d: number; c: string; dur: number; delay: number }

/*
 * Posições fixas (pré-render idêntico ao cliente). As estrelas ficam nas margens:
 * no celular aparecem acima e abaixo do cartão; no desktop, nas laterais.
 * `d` é a profundidade do parallax em px (perto = maior).
 */
const chrome: Chrome[] = [
  { x: "4%", y: "6%", s: "clamp(58px, 9vw, 120px)", d: 18, r: -14, dur: 12, delay: -3 },
  { x: "82%", y: "2%", s: "clamp(46px, 7vw, 96px)", d: 26, r: 16, dur: 10, delay: -7 },
  { x: "87%", y: "56%", s: "clamp(62px, 9.5vw, 132px)", d: 14, r: 8, dur: 13, delay: -1 },
  { x: "2%", y: "74%", s: "clamp(50px, 8vw, 108px)", d: 22, r: -6, dur: 11, delay: -5 },
  { x: "72%", y: "90%", s: "clamp(38px, 5.5vw, 76px)", d: 30, r: 22, dur: 9, delay: -2 },
  { x: "20%", y: "38%", s: "clamp(30px, 4vw, 58px)", d: 34, r: -24, dur: 10, delay: -6 },
  { x: "75%", y: "28%", s: "clamp(28px, 3.6vw, 52px)", d: 38, r: 30, dur: 8, delay: -4 },
]

const VINHO = "var(--color-vinho)"
const LILAS = "var(--color-lilas)"
const BRANCO = "#ffffff"
const AZUL = "#8fbff5"

const sparks: Spark[] = [
  { x: "14%", y: "18%", s: 24, d: 10, c: VINHO, dur: 3.6, delay: -1 },
  { x: "30%", y: "8%", s: 16, d: 16, c: LILAS, dur: 4.4, delay: -2.5 },
  { x: "66%", y: "12%", s: 30, d: 12, c: BRANCO, dur: 3.2, delay: -0.4 },
  { x: "93%", y: "30%", s: 19, d: 20, c: VINHO, dur: 4.8, delay: -3.1 },
  { x: "9%", y: "50%", s: 32, d: 8, c: BRANCO, dur: 3.9, delay: -1.7 },
  { x: "28%", y: "62%", s: 16, d: 24, c: AZUL, dur: 4.2, delay: -0.9 },
  { x: "79%", y: "44%", s: 22, d: 14, c: LILAS, dur: 3.4, delay: -2.2 },
  { x: "95%", y: "78%", s: 27, d: 18, c: BRANCO, dur: 4.6, delay: -3.6 },
  { x: "60%", y: "80%", s: 19, d: 22, c: VINHO, dur: 3.8, delay: -1.2 },
  { x: "18%", y: "90%", s: 24, d: 12, c: LILAS, dur: 4.1, delay: -2.8 },
  { x: "44%", y: "95%", s: 16, d: 28, c: BRANCO, dur: 3.5, delay: -0.6 },
  { x: "50%", y: "3%", s: 19, d: 20, c: VINHO, dur: 4.3, delay: -3.3 },
]

/** Faixa vertical "the hunnie club" das laterais, como na capa do manual de marca. */
const SIDE_TEXT = Array.from({ length: 6 }, () => "the hunnie club").join(" · ")

function SideType({ side }: { side: "left" | "right" }) {
  return (
    <div className={`side-type side-type--${side}`}>
      <div className="side-track">
        <span>{SIDE_TEXT} · </span>
        <span>{SIDE_TEXT} · </span>
      </div>
    </div>
  )
}

/** Fundo da bio: estrelas cromadas da marca flutuando e brilhos de quatro pontas piscando devagar. */
export function StarField() {
  return (
    <div className="backdrop" aria-hidden>
      <SideType side="left" />
      <SideType side="right" />
      {chrome.map((star) => (
        <span
          key={`${star.x}-${star.y}`}
          className="star star-chrome"
          style={
            {
              "--x": star.x,
              "--y": star.y,
              "--s": star.s,
              "--d": star.d,
              "--r": `${star.r}deg`,
              "--dur": `${star.dur}s`,
              "--delay": `${star.delay}s`,
            } as CSSProperties
          }
        >
          <img src={asset("brand/estrela-cromada.webp")} alt="" width={360} height={355} decoding="async" />
        </span>
      ))}
      {sparks.map((spark) => (
        <span
          key={`${spark.x}-${spark.y}`}
          className="star star-spark"
          style={
            {
              "--x": spark.x,
              "--y": spark.y,
              "--s": `${spark.s}px`,
              "--d": spark.d,
              "--c": spark.c,
              "--dur": `${spark.dur}s`,
              "--delay": `${spark.delay}s`,
            } as CSSProperties
          }
        >
          <SparkleIcon />
        </span>
      ))}
    </div>
  )
}
