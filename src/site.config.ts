/**
 * Identidade, contato e SEO do site — fonte única.
 *
 * Lido pelo app (header, CTAs, rodapé) e pelo plugin `scripts/seo-plugin.ts`,
 * que gera as metas do <head>, o JSON-LD, o robots.txt e o sitemap.xml.
 * Troque todos os valores de exemplo antes da entrega (o build avisa).
 *
 * Este arquivo é importado pelo `vite.config.ts` (Node): sem alias `@/` e sem
 * importar código do app aqui.
 */

export type SchemaType =
  | "LocalBusiness"
  | "ProfessionalService"
  | "Person"
  | "Organization"
  | "Store"
  | "OnlineStore"
  | "Restaurant"
  | "BeautySalon"
  | "HairSalon"
  | "Dentist"
  | "MedicalClinic"
  | "Physician"
  | "LegalService"
  | "Attorney"
  | "AccountingService"
  | "AutoRepair"
  | "Bakery"
  | "CafeOrCoffeeShop"
  | "PetStore"
  | "VeterinaryCare"
  | "SportsActivityLocation"
  | "HealthClub"
  | "EducationalOrganization"
  | (string & {})

export type SiteConfig = {
  /** Nome da marca como o cliente quer ser buscado. */
  name: string
  /** URL canônica final, com protocolo e barra no fim. */
  url: string
  /** `<title>` da home: "Marca · o que faz (+ cidade)". 50–60 caracteres. */
  title: string
  /** Meta description: benefício + serviço + onde + convite. 140–160 caracteres. */
  description: string
  lang: string
  /** Formato Open Graph (`pt_BR`). */
  locale: string
  /** Cor da barra do navegador no mobile (igual ao fundo do topo). */
  themeColor: string
  /** Caminho em `public/` — PNG ou JPG 1200×630. */
  ogImage: string
  /** Caminho em `public/` do logo quadrado (JSON-LD `logo`). */
  logo?: string
  ogImageAlt: string
  /** Tipo schema.org mais específico que descreve o negócio. Ver a skill `seo`. */
  schemaType: SchemaType
  /** Contato direto. Marca que atende só por redes deixa os campos de fora. */
  contact: {
    /** DDI + DDD + número, só dígitos. */
    whatsapp?: string
    whatsappMessage?: string
    email?: string
    phone?: string
  }
  /** Perfis oficiais (viram `sameAs` no JSON-LD). */
  social: {
    instagram?: string
    facebook?: string
    linkedin?: string
    youtube?: string
    tiktok?: string
    pinterest?: string
    shopee?: string
    googleBusiness?: string
  }
  /** Endereço físico. Deixe `undefined` para negócio só online. */
  address?: {
    street: string
    locality: string
    region: string
    postalCode: string
    country: string
  }
  /** Cidades/regiões atendidas (SEO local). */
  areaServed?: string[]
  /** Horário em formato schema.org: "Mo-Fr 09:00-18:00". */
  openingHours?: string[]
  priceRange?: string
  /** Temas que a marca domina (vira `knowsAbout`). */
  knowsAbout?: string[]
  /** Liberar crawlers de IA (GPTBot, ClaudeBot, PerplexityBot…) no robots.txt. */
  allowAiCrawlers: boolean
}

export const site: SiteConfig = {
  name: "The Hunnie Club",
  url: "https://thehunnieclub.com.br/",
  title: "The Hunnie Club · Colecionáveis de K-pop e photocards",
  description:
    "Colecionáveis de K-pop feitos com carinho: photocards e itens exclusivos para Hunnies. Enviamos para todo o Brasil — compre na nossa loja da Shopee.",
  lang: "pt-BR",
  locale: "pt_BR",
  themeColor: "#F2E5F9",
  ogImage: "/og-image.png",
  ogImageAlt: "The Hunnie Club — colecionáveis de K-pop feitos com carinho",
  logo: "/icon-512.png",
  schemaType: "OnlineStore",
  contact: {},
  social: {
    instagram: "https://www.instagram.com/thehunnieclub_",
    tiktok: "https://www.tiktok.com/@thehunnieclub",
    shopee: "https://shopee.com.br/thehunnieclub",
  },
  areaServed: ["Brasil"],
  knowsAbout: ["K-pop", "photocards", "colecionáveis de K-pop"],
  allowAiCrawlers: true,
}
