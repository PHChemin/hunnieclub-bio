import { useEffect, useRef, type ReactNode } from "react"

import { prefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { cn } from "@/lib/utils"

type HoloCardProps = {
  children: ReactNode
  className?: string
}

const MAX_TILT_X = 6
const MAX_TILT_Y = 8

/**
 * Inclina o photocard em 3D seguindo o ponteiro e desliza a película holográfica.
 * Atua sobre o primeiro filho (o `.card`).
 * Escreve `--px`/`--py` no `<html>` para as estrelas do fundo fazerem parallax.
 * Só com mouse e sem reduced motion; no toque o cartão fica parado.
 */
export function HoloCard({ children, className }: HoloCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    const card = host?.firstElementChild as HTMLElement | null
    if (!card) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || prefersReducedMotion()) return

    const root = document.documentElement
    let frame = 0
    let x = 0.5
    let y = 0.5

    const paint = () => {
      frame = 0
      card.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_TILT_X}deg`)
      card.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_TILT_Y}deg`)
      card.style.setProperty("--mx", x.toFixed(3))
      root.style.setProperty("--px", ((x - 0.5) * 2).toFixed(3))
      root.style.setProperty("--py", ((y - 0.5) * 2).toFixed(3))
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      x = event.clientX / window.innerWidth
      y = event.clientY / window.innerHeight
      schedule()
    }

    // Ponteiro saiu da janela: `mouseout` sem `relatedTarget` (pointerleave no <html> falha em alguns navegadores).
    const onOut = (event: MouseEvent) => {
      if (event.relatedTarget) return
      x = 0.5
      y = 0.5
      schedule()
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("mouseout", onOut)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("mouseout", onOut)
      for (const name of ["--rx", "--ry", "--mx"]) card.style.removeProperty(name)
      root.style.removeProperty("--px")
      root.style.removeProperty("--py")
    }
  }, [])

  return (
    <div ref={ref} className={cn("photocard", className)}>
      {children}
    </div>
  )
}
