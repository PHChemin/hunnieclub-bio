import { useEffect } from "react"

const CLASS = "is-scrolling"
const IDLE_MS = 140

/**
 * Marca o `<html>` com `.is-scrolling` enquanto a página rola. O CSS usa isso para
 * suspender o hover dos botões: sem ele, cada botão que passa sob o cursor dispara
 * a transição de entrada e saída no meio do scroll.
 */
export function useScrollingClass() {
  useEffect(() => {
    const root = document.documentElement
    let timer = 0

    const onScroll = () => {
      if (!timer) root.classList.add(CLASS)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        timer = 0
        root.classList.remove(CLASS)
      }, IDLE_MS)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.clearTimeout(timer)
      root.classList.remove(CLASS)
    }
  }, [])
}
