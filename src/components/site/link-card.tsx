import { ArrowUpRight, Package } from "lucide-react"
import type { ReactNode } from "react"

import type { BioLink, LinkMark } from "@/content"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

import { InstagramIcon, ShopeeIcon, SparkleIcon, TikTokIcon } from "./link-icons"

/** Adesivo redondo à esquerda do botão, no formato das capas de destaque da marca. */
const stickers: Record<LinkMark, { className: string; content: ReactNode }> = {
  shopee: {
    className: "bg-white text-vinho-fundo",
    content: <ShopeeIcon className="size-[52%]" />,
  },
  // Recorte quadrado centrado no medalhão do H (a foto de perfil do Instagram).
  hunnieclub: {
    className: "bg-lilas-claro",
    content: (
      <img
        src={asset("brand/selo-avatar.webp")}
        alt=""
        width={192}
        height={192}
        loading="lazy"
        decoding="async"
        className="size-full object-cover"
      />
    ),
  },
  // Logotipo próprio da HunnieBox entra aqui quando o arquivo existir em public/brand/.
  hunniebox: {
    className: "bg-azul text-tinta",
    content: <Package className="size-[50%]" strokeWidth={1.75} aria-hidden />,
  },
  tiktok: {
    className: "bg-rosa text-tinta",
    content: <TikTokIcon className="size-[46%]" />,
  },
  parcerias: {
    className: "bg-azul",
    content: (
      <img
        src={asset("brand/smiley-cromado.webp")}
        alt=""
        width={240}
        height={240}
        loading="lazy"
        decoding="async"
        className="size-[78%]"
      />
    ),
  },
}

/** Rede de origem mostrada ao lado do detalhe, quando o rótulo não diz qual é. */
const platformHint: Partial<Record<LinkMark, ReactNode>> = {
  hunniebox: <InstagramIcon className="size-3.5 shrink-0" />,
}

type LinkCardProps = {
  link: BioLink
  /** `shop`: botão principal, cheio, maior. */
  variant?: "shop" | "default"
  className?: string
}

/** Botão da bio: adesivo com a marca de destino, rótulo, detalhe e seta. Abre em nova aba. */
export function LinkCard({ link, variant = "default", className }: LinkCardProps) {
  const shop = variant === "shop"
  const sticker = stickers[link.mark]

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "link-card flex w-full items-center gap-3.5 rounded-[1.4rem] text-left",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-vinho-noite",
        shop
          ? "link-card--shop min-h-19 bg-vinho-fundo py-3 pr-4 pl-3 text-white shadow-[0_14px_28px_-14px_rgb(142_42_93/0.7)]"
          : "min-h-16 border border-lilas/45 bg-white/75 py-2.5 pr-3.5 pl-2.5 text-tinta shadow-[0_8px_18px_-14px_rgb(61_20_51/0.45)]",
        className,
      )}
    >
      {/* Cor do hover numa camada própria: acende por opacidade, sem repintar o botão. */}
      <span className="link-tint" aria-hidden />
      <span className="relative shrink-0" aria-hidden>
        <span
          className={cn(
            "link-sticker grid place-items-center overflow-hidden rounded-full ring-1 ring-black/5",
            shop ? "size-13" : "size-11",
            sticker.className,
          )}
        >
          {sticker.content}
        </span>
        <SparkleIcon className={cn("link-spark", shop ? "text-white" : "text-vinho")} />
      </span>

      <span className="min-w-0 flex-1">
        <span className={cn("block leading-tight font-bold", shop ? "text-[1.1rem]" : "text-[1rem]")}>
          {link.label}
        </span>
        <span
          className={cn(
            "mt-0.5 flex items-center gap-1.5 text-[0.84rem] leading-snug font-medium",
            shop ? "text-white/90" : "text-tinta-suave",
          )}
        >
          {platformHint[link.mark]}
          <span className="truncate">{link.detail}</span>
        </span>
      </span>

      <span
        className={cn(
          "link-arrow relative grid size-8 shrink-0 place-items-center rounded-full",
          shop ? "bg-white/15 text-white" : "bg-lilas-claro text-vinho-fundo",
        )}
        aria-hidden
      >
        <ArrowUpRight className="size-4" strokeWidth={2.25} />
        {/* Estado preenchido por cima, trocado por opacidade. */}
        <span
          className={cn(
            "link-arrow-fill absolute inset-0 grid place-items-center rounded-full",
            shop ? "bg-white text-vinho-fundo" : "bg-vinho-fundo text-white",
          )}
        >
          <ArrowUpRight className="size-4" strokeWidth={2.25} />
        </span>
      </span>
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
