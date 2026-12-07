import { useEffect, useRef, useState } from "react"
import { getCategories, listProducts } from "./api/products"
import { getErrorMessage, isCancel } from "./api/client"
import CategorySelect from "./components/CategorySelect"
import SearchBox from "./components/SearchBox"
import ProductCard from "./components/ProductCard"
import SkeletonCard from "./components/SkeletonCard"
import ProductDialog from "./components/ProductDialog"

const PAGE_SIZE = 12
const gridClass = "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"

export default function App() {
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState("")
  const [search, setSearch] = useState("")

  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const [status, setStatus] = useState("loading") // "loading" | "error" | "ready"
  const [error, setError] = useState("")
  const [loadingMore, setLoadingMore] = useState(false)
  const [moreError, setMoreError] = useState("")
  const [reloadKey, setReloadKey] = useState(0)
  const [selectedId, setSelectedId] = useState(null)

  const controllerRef = useRef(null)
  const categoriesLoaded = useRef(false)

  // First page: runs on mount and whenever the category or search changes
  useEffect(() => {
    const controller = new AbortController() // cancels the previous request on cleanup
    controllerRef.current = controller
    setStatus("loading")
    setError("")
    setMoreError("")

    async function load() {
      try {
        const query = { category, search: search.trim(), skip: 0, limit: PAGE_SIZE, signal: controller.signal }
        let page

        if (!categoriesLoaded.current) {
          // Step 3: categories and products in PARALLEL
          const [cats, firstPage] = await Promise.all([
            getCategories({ signal: controller.signal }),
            listProducts(query),
          ])
          setCategories(cats)
          categoriesLoaded.current = true
          page = firstPage
        } else {
          page = await listProducts(query)
        }

        setProducts(page.products)
        setTotal(page.total)
        setStatus("ready")
      } catch (err) {
        if (isCancel(err)) return // a newer request replaced this one
        setError(getErrorMessage(err))
        setStatus("error")
      }
    }

    load()
    return () => controller.abort()
  }, [category, search, reloadKey])

  // Step 5: next page, using skip = how many we already have
  async function loadMore() {
    setLoadingMore(true)
    setMoreError("")
    try {
      const page = await listProducts({
        category,
        search: search.trim(),
        skip: products.length,
        limit: PAGE_SIZE,
        signal: controllerRef.current.signal,
      })
      setProducts((prev) => [...prev, ...page.products])
      setTotal(page.total)
    } catch (err) {
      if (!isCancel(err)) setMoreError(getErrorMessage(err))
    } finally {
      setLoadingMore(false)
    }
  }

  // Search and category are alternatives: choosing one clears the other
  function handleSearch(value) {
    setSearch(value)
    if (value.trim()) setCategory("")
  }
  function handleCategory(value) {
    setCategory(value)
    setSearch("")
  }

  const hasMore = products.length < total

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">
      <header className="bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-800 px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">Week 6 · Axios</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight">Product Catalogue</h1>
          <p className="mt-2 max-w-xl text-teal-100">
            Browse, search and filter products. Every request goes through one Axios service layer.
          </p>
        </div>
      </header>

      <main className="mx-auto -mt-6 max-w-6xl space-y-6 px-4 pb-16">
        {/* Controls */}
        <section
          aria-label="Filters"
          className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:flex-row"
        >
          <SearchBox value={search} onChange={handleSearch} />
          <CategorySelect categories={categories} value={category} onChange={handleCategory} />
        </section>

        {/* Results */}
        <section aria-label="Products" aria-live="polite">
          {status === "loading" && (
            <div className={gridClass} aria-busy="true">
              {Array.from({ length: PAGE_SIZE }, (_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {status === "error" && (
            <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
              <p className="text-lg font-semibold text-rose-900">Could not load products</p>
              <p className="mt-1 text-sm text-rose-800">{error}</p>
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="mt-4 rounded-lg bg-teal-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
              >
                Try again
              </button>
            </div>
          )}

          {status === "ready" && products.length === 0 && (
            <p className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-600">
              No products match your search.
            </p>
          )}

          {status === "ready" && products.length > 0 && (
            <>
              <p className="mb-4 text-sm text-stone-600">
                Showing <strong>{products.length}</strong> of {total} products
              </p>
              <div className={gridClass}>
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} onOpen={setSelectedId} />
                ))}
              </div>

              {moreError && (
                <p role="alert" className="mt-4 text-center text-sm text-rose-700">
                  {moreError}
                </p>
              )}

              {hasMore && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="rounded-full bg-teal-700 px-8 py-3 font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loadingMore ? "Loading…" : "Load more"}
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      {selectedId !== null && <ProductDialog productId={selectedId} onClose={() => setSelectedId(null)} />}
    </div>
  )
}