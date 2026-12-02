import { useEffect, useState } from 'react'
import { isCategoryId } from '../data/categories'
import type { CategoryId } from '../data/types'

function readParams() {
  const params = new URLSearchParams(window.location.search)
  const category = params.get('categoria')
  return {
    category: isCategoryId(category) ? category : null,
    query: params.get('busca') ?? '',
  }
}

/**
 * Categoria e busca ficam na query string (?categoria=bolos&busca=chocolate),
 * sem criar entradas no histórico: recarregar ou compartilhar mantém o filtro.
 */
export function useFilters() {
  const [initial] = useState(readParams)
  const [category, setCategory] = useState<CategoryId | null>(initial.category)
  const [query, setQuery] = useState(initial.query)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (category) params.set('categoria', category)
    else params.delete('categoria')
    const trimmed = query.trim()
    if (trimmed) params.set('busca', trimmed)
    else params.delete('busca')
    const search = params.toString()
    const url = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`
    window.history.replaceState(window.history.state, '', url)
  }, [category, query])

  return { category, setCategory, query, setQuery }
}
