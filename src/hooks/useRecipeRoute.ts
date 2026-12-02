import { useCallback, useEffect, useState } from 'react'
import { recipeBySlug } from '../data/recipes'

const PREFIX = 'receita/'

function readHash(): string | null {
  const hash = decodeURIComponent(window.location.hash.slice(1))
  if (!hash.startsWith(PREFIX)) return null
  const slug = hash.slice(PREFIX.length)
  return recipeBySlug.has(slug) ? slug : null
}

/**
 * A receita aberta fica no hash (#receita/pao-brioche): o link pode ser
 * compartilhado e o "voltar" do navegador fecha a receita.
 */
export function useRecipeRoute() {
  const [slug, setSlug] = useState<string | null>(readHash)

  useEffect(() => {
    const sync = () => setSlug(readHash())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  /** Abre a partir da lista: cria uma entrada no histórico. */
  const open = useCallback((next: string) => {
    window.history.pushState({ recipe: true }, '', `#${PREFIX}${next}`)
    setSlug(next)
  }, [])

  /** Troca de receita com a gaveta aberta: substitui a entrada, e o "voltar" continua fechando. */
  const go = useCallback((next: string) => {
    window.history.replaceState(window.history.state, '', `#${PREFIX}${next}`)
    setSlug(next)
  }, [])

  const close = useCallback(() => {
    const state = window.history.state as { recipe?: boolean } | null
    if (state?.recipe) {
      window.history.back()
    } else {
      // Aberta por link direto: só limpa o hash.
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
      setSlug(null)
    }
  }, [])

  return { slug, open, go, close }
}
