/**
 * Textos e links da bio. A página lê daqui; layout não carrega texto solto.
 * Identidade e SEO ficam em `src/site.config.ts`.
 */

export const bio = {
  /** Rótulo do topo do cartão, no tom das embalagens da marca. */
  kicker: "Exclusive for hunnies",
  tagline: "Colecionáveis de kpop feitos com carinho.",
  /** Chamada acima do botão da loja, em dois trechos que quebram juntos no celular. */
  shipping: ["📦 Enviamos para todo o Brasil.", "Compre aqui ⤵️"],
  linksTitle: "Links da The Hunnie Club",
  signoff: "Thank you for being part of the club",
} as const

/** Ícone ou logo que vai no adesivo à esquerda do botão. */
export type LinkMark = "shopee" | "hunnieclub" | "hunniebox" | "tiktok" | "parcerias"

export type BioLink = {
  label: string
  detail: string
  href: string
  mark: LinkMark
}

/** Link principal: a loja. Fica no topo e em destaque. */
export const shopLink: BioLink = {
  label: "Comprar na Shopee",
  detail: "Loja oficial The Hunnie Club",
  href: "https://br.shp.ee/DpMABodN",
  mark: "shopee",
}

/** Demais links, na ordem de exibição. */
export const links: BioLink[] = [
  {
    label: "Instagram",
    detail: "@thehunnieclub_",
    href: "https://instagram.com/thehunnieclub_",
    mark: "hunnieclub",
  },
  {
    label: "HunnieBox",
    detail: "@thehunniebox_",
    href: "https://instagram.com/thehunniebox_",
    mark: "hunniebox",
  },
  {
    label: "TikTok",
    detail: "@thehunnieclub",
    href: "https://www.tiktok.com/@thehunnieclub",
    mark: "tiktok",
  },
  {
    label: "Programa de Parcerias",
    detail: "Inscrições pelo formulário",
    href: "https://forms.gle/RzVdEaCnK4p7cHix8",
    mark: "parcerias",
  },
]
