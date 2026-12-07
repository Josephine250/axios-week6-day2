import { useEffect, useRef, useState } from "react"
import { getProduct } from "../api/products"
import { getErrorMessage, isCancel } from "../api/client"

export default function ProductDialog({ productId, onClose }) {
  const dialogRef = useRef(null)
  const [product, setProduct] = useState(null)
  const [error, setError] = useState("")

  // Open as a modal when mounted (the guard avoids a StrictMode double call)
  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  // Load the full details
  useEffect(() => {
    const controller = new AbortController()
    setProduct(null)
    setError("")

    getProduct(productId, { signal: controller.signal })
      .then(setProduct)
      .catch((err) => {
        if (!isCancel(err)) setError(getErrorMessage(err))
      })

    return () => controller.abort()
  }, [productId])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} // backdrop click
      aria-label="Product details"
      className="m-auto w-[min(90vw,42rem)] rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-stone-950/60"
    >
      <div className="relative p-6">
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          aria-label="Close details"
          className="absolute right-4 top-4 rounded-lg p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
        >
          ✕
        </button>

        {error && (
          <p role="alert" className="rounded-xl bg-rose-50 p-4 text-rose-800">
            {error}
          </p>
        )}

        {!product && !error && (
          <div className="animate-pulse space-y-3" role="status" aria-label="Loading details">
            <div className="h-48 rounded-xl bg-stone-200" />
            <div className="h-6 w-2/3 rounded bg-stone-200" />
            <div className="h-4 w-full rounded bg-stone-200" />
          </div>
        )}

        {product && (
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl bg-stone-100 p-2">
              <img src={product.thumbnail} alt={product.title} className="w-full object-contain" />
            </div>
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold capitalize text-teal-900">
                {product.category}
              </span>
              <h2 className="text-2xl font-extrabold text-stone-900">{product.title}</h2>
              {product.brand && <p className="text-sm text-stone-500">by {product.brand}</p>}
              <p className="text-sm leading-relaxed text-stone-700">{product.description}</p>
              <dl className="grid grid-cols-3 gap-2 text-center text-sm">
                <div className="rounded-lg bg-teal-50 p-2">
                  <dt className="text-xs text-teal-800">Price</dt>
                  <dd className="font-bold text-teal-900">${product.price}</dd>
                </div>
                <div className="rounded-lg bg-amber-50 p-2">
                  <dt className="text-xs text-amber-800">Rating</dt>
                  <dd className="font-bold text-amber-900">★ {product.rating.toFixed(1)}</dd>
                </div>
                <div className="rounded-lg bg-stone-100 p-2">
                  <dt className="text-xs text-stone-600">In stock</dt>
                  <dd className="font-bold text-stone-900">{product.stock}</dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}