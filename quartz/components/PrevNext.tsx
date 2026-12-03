import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug, resolveRelative } from "../util/path"

// pages du livre : <langue>/<dossier numéroté>/<page>, ex. fr/2-systeme-de-jeu/01-vis
const BOOK_PAGE = /^[^/]+\/\d[^/]*\/[^/]+$/

export default (() => {
  const PrevNext: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
    const slug = fileData.slug
    if (!slug || !BOOK_PAGE.test(slug) || slug.endsWith("/index")) return null

    const lang = slug.split("/")[0]
    const pages = allFiles
      .filter((f) => f.slug && f.slug.startsWith(lang + "/") && BOOK_PAGE.test(f.slug))
      .filter((f) => !f.slug!.endsWith("/index"))
      .sort((a, b) => a.slug!.localeCompare(b.slug!, "fr", { numeric: true }))

    const i = pages.findIndex((f) => f.slug === slug)
    if (i === -1) return null
    const prev = pages[i - 1]
    const next = pages[i + 1]
    if (!prev && !next) return null

    const link = (p: typeof prev, dir: "prev" | "next") =>
      p ? (
        <a class={`prevnext-${dir} internal`} href={resolveRelative(slug, p.slug as FullSlug)}>
          <span class="prevnext-label">{dir === "prev" ? "← Précédent" : "Suivant →"}</span>
          <span class="prevnext-title">{p.frontmatter?.title}</span>
        </a>
      ) : (
        <span />
      )

    return (
      <nav class="prevnext">
        {link(prev, "prev")}
        {link(next, "next")}
      </nav>
    )
  }

  PrevNext.css = `
.prevnext { display: flex; justify-content: space-between; gap: 1rem; margin: 2rem 0 1rem; }
.prevnext a { display: flex; flex-direction: column; max-width: 48%; padding: 0.6rem 1rem;
  border: 1px solid var(--lightgray); border-radius: 5px; text-decoration: none; }
.prevnext a:hover { border-color: var(--secondary); }
.prevnext-next { text-align: right; margin-left: auto; }
.prevnext-label { font-size: 0.8rem; color: var(--gray); }
.prevnext-title { color: var(--secondary); font-weight: 600; }
`
  return PrevNext
}) satisfies QuartzComponentConstructor
