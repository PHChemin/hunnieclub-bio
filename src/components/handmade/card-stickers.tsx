import type { CSSProperties } from "react"

import { asset } from "@/lib/asset"

/** Posição de cada adesivo em relação ao cartão; fica metade para fora, sem cobrir texto. */
const stickers = [
  { pos: "-top-6 -right-4 w-14 sm:-top-7 sm:-right-6 sm:w-18", r: 16, dur: 9, delay: -2 },
  { pos: "top-44 -left-5 w-11 sm:top-40 sm:-left-7 sm:w-14", r: -20, dur: 11, delay: -5 },
  { pos: "-bottom-5 -left-3 w-13 sm:-bottom-6 sm:-left-6 sm:w-16", r: -8, dur: 10, delay: -7 },
]

/**
 * Estrelas cromadas coladas nas bordas do photocard, como os adesivos que colecionadores
 * põem nos cards. Saltam em 3D quando o cartão inclina. Decorativas.
 */
export function CardStickers() {
  return (
    <div className="card-stickers" aria-hidden>
      {stickers.map((sticker) => (
        <span
          key={sticker.pos}
          className={`card-sticker star-chrome ${sticker.pos}`}
          style={
            {
              "--r": `${sticker.r}deg`,
              "--dur": `${sticker.dur}s`,
              "--delay": `${sticker.delay}s`,
            } as CSSProperties
          }
        >
          <img src={asset("brand/estrela-cromada.webp")} alt="" width={360} height={355} decoding="async" />
        </span>
      ))}
    </div>
  )
}
