import { StarField } from "@/components/handmade"
import { useScrollingClass } from "@/hooks"
import { Bio } from "@/sections"

/** A página só compõe: fundo de estrelas e a bio. */
export default function App() {
  useScrollingClass()

  return (
    <div className="relative isolate overflow-x-clip text-foreground">
      <StarField />
      <Bio />
    </div>
  )
}
