import { useState, type CSSProperties } from "react"

import { SparkleIcon } from "@/components/site/link-icons"
import { prefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

/** Faíscas que saem do lacre no impacto: ângulo, distância, tamanho e cor. */
const burst = [
  { a: 0, dist: 118, sz: 18, c: "var(--color-vinho)" },
  { a: 45, dist: 96, sz: 12, c: "var(--color-lilas)" },
  { a: 90, dist: 124, sz: 16, c: "#8fbff5" },
  { a: 135, dist: 100, sz: 12, c: "var(--color-vinho)" },
  { a: 180, dist: 116, sz: 18, c: "var(--color-lilas)" },
  { a: 225, dist: 98, sz: 12, c: "#8fbff5" },
  { a: 270, dist: 126, sz: 16, c: "var(--color-vinho)" },
  { a: 315, dist: 100, sz: 12, c: "var(--color-lilas)" },
]

const SEAL = "brand/selo-metalico.webp"

type WaxSealProps = { className?: string }

/**
 * Momento assinatura: o lacre metálico do H desce e carimba o cartão, com onda e faíscas.
 * Depois flutua e recebe um brilho cromado de tempos em tempos. Tocar nele carimba de novo.
 * Decorativo (o nome da marca está no h1).
 */
export function WaxSeal({ className }: WaxSealProps) {
  const [round, setRound] = useState(0)

  const restamp = () => {
    if (prefersReducedMotion()) return
    setRound((value) => value + 1)
  }

  // Na carga o carimbo espera o cartão entrar; ao tocar, começa na hora.
  const style = { "--t0": round === 0 ? "250ms" : "0ms" } as CSSProperties

  return (
    <div className={cn("seal", className)} onClick={restamp} aria-hidden>
      <div className="seal-float">
        <div key={round} className="seal-stamp" style={style}>
          <img
            src={asset(SEAL)}
            alt=""
            width={500}
            height={500}
            fetchPriority="high"
            className="seal-img"
            draggable={false}
          />
          <span
            className="seal-glint"
            style={{ maskImage: `url(${asset(SEAL)})`, WebkitMaskImage: `url(${asset(SEAL)})` }}
          />
          <span className="seal-ring" />
          <span className="seal-burst">
            {burst.map((spark) => (
              <i
                key={spark.a}
                style={
                  {
                    "--a": `${spark.a}deg`,
                    "--dist": `${spark.dist}px`,
                    "--sz": `${spark.sz}px`,
                    "--c": spark.c,
                  } as CSSProperties
                }
              >
                <SparkleIcon />
              </i>
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}
