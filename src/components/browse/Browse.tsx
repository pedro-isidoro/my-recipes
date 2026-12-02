import { ArrowRight, Search, X } from 'lucide-react'
import type { Ref } from 'react'
import { categories, categoryById } from '../../data/categories'
import type { CategoryId } from '../../data/types'
import { ingredientCount, plural, type SearchResult } from '../../lib/recipes'
import { buttonStyles, chipStyles } from '../ui/buttonStyles'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  ref?: Ref<HTMLInputElement>
}

export function SearchField({ value, onChange, ref }: SearchFieldProps) {
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <label htmlFor="busca" className="text-sm font-medium">
        Buscar por receita ou ingrediente
      </label>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-muted" />
        <input
          ref={ref}
          id="busca"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && value) {
              event.preventDefault()
              onChange('')
            }
          }}
          placeholder="Ex.: chocolate, fermento, maçã"
          autoComplete="off"
          enterKeyHint="search"
          className="h-13 w-full rounded-full border border-line-strong bg-surface pr-14 pl-12 text-base text-ink shadow-[var(--edge)] placeholder:text-ink-muted/80 hover:border-ink-muted focus-visible:border-accent"
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Limpar busca"
            className="absolute top-1/2 right-1 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-surface-2 hover:text-ink"
          >
            <X aria-hidden className="size-5" />
          </button>
        ) : (
          <kbd
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 rounded-md border border-line-strong px-2 py-0.5 font-sans text-xs text-ink-muted md:block"
          >
            /
          </kbd>
        )}
      </div>
    </div>
  )
}

interface CategoryChipsProps {
  active: CategoryId | null
  counts: Record<CategoryId, number>
  total: number
  onChange: (category: CategoryId | null) => void
}

export function CategoryChips({ active, counts, total, onChange }: CategoryChipsProps) {
  const options: { id: CategoryId | null; label: string; count: number }[] = [
    { id: null, label: 'Todas', count: total },
    ...categories.map((c) => ({ id: c.id, label: c.label, count: counts[c.id] })),
  ]
  return (
    <div role="group" aria-label="Filtrar por categoria" className="chip-scroller -mx-4 flex gap-2 overflow-x-auto px-4 py-3 md:mx-0 md:flex-wrap md:px-0">
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          aria-pressed={active === option.id}
          onClick={() => onChange(option.id)}
          className={chipStyles}
        >
          {option.label}
          <span className="text-xs tabular-nums opacity-70">{option.count}</span>
        </button>
      ))}
    </div>
  )
}

interface RecipeCardProps {
  result: SearchResult
  index: number
  onOpen: (slug: string) => void
}

export function RecipeCard({ result, index, onOpen }: RecipeCardProps) {
  const { recipe, ingredientHits } = result
  const hits = ingredientHits.slice(0, 2)
  const more = ingredientHits.length - hits.length
  return (
    <li className="card-enter" style={{ animationDelay: `${Math.min(index, 8) * 30}ms` }}>
      <button
        type="button"
        onClick={() => onOpen(recipe.slug)}
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-[var(--edge)] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong"
      >
        <span className="block aspect-[4/3] w-full overflow-hidden bg-surface-2">
          <img
            src={recipe.image.src}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ objectPosition: recipe.image.position }}
            className="size-full object-cover transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
          />
        </span>
        <span className="flex flex-1 flex-col gap-2 p-4">
          <span className="text-xs font-medium tracking-wide text-ink-muted uppercase">
            {categoryById[recipe.category].singular}
          </span>
          <span className="font-display text-xl leading-tight font-semibold">{recipe.title}</span>
          <span className="text-sm text-ink-muted">
            {plural(ingredientCount(recipe), 'ingrediente', 'ingredientes')} · {plural(recipe.steps.length, 'passo', 'passos')}
          </span>
          {hits.length > 0 && (
            <span className="mt-1 flex flex-col gap-1 rounded-lg bg-accent-soft px-3 py-2 text-sm">
              <span className="text-ink-muted">Leva:</span>
              {hits.map((hit) => (
                <span key={hit} className="text-ink">
                  {hit}
                </span>
              ))}
              {more > 0 && <span className="text-ink-muted">e mais {more}</span>}
            </span>
          )}
          <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-accent">
            Ver receita
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </span>
      </button>
    </li>
  )
}

interface EmptyStateProps {
  category: CategoryId | null
  query: string
  onClearQuery: () => void
  onShowAll: () => void
}

export function EmptyState({ category, query, onClearQuery, onShowAll }: EmptyStateProps) {
  const trimmed = query.trim()
  const label = category ? categoryById[category].label.toLowerCase() : null
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-10">
      {trimmed ? (
        <>
          <p className="font-display text-xl font-semibold">
            Nenhuma receita {label ? `de ${label} ` : ''}com “{trimmed}”
          </p>
          <p className="text-ink-muted">Confira a grafia ou tente outro ingrediente.</p>
        </>
      ) : (
        <>
          <p className="font-display text-xl font-semibold">Ainda não há {label} por aqui</p>
          <p className="text-ink-muted">Essa parte do caderno ainda está em branco.</p>
        </>
      )}
      <div className="flex flex-wrap gap-2 pt-1">
        {trimmed && (
          <button type="button" onClick={onClearQuery} className={buttonStyles.primary}>
            Limpar busca
          </button>
        )}
        {category && (
          <button type="button" onClick={onShowAll} className={trimmed ? buttonStyles.secondary : buttonStyles.primary}>
            Ver todas as categorias
          </button>
        )}
      </div>
    </div>
  )
}
