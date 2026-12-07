export default function ProductCard({ product, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(product.id)}
      className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-teal-500 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
    >
      <div className="aspect-square overflow-hidden rounded-xl bg-stone-100">
        <img
          src={product.thumbnail}
          alt=""
          loading="lazy"
          className="h-full w-full object-contain transition group-hover:scale-105"
        />
      </div>
      <h3 className="mt-3 line-clamp-2 min-h-10 text-sm font-semibold text-stone-900">
        {product.title}
      </h3>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-lg font-bold text-teal-800">${product.price}</span>
        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
          ★ {product.rating.toFixed(1)}
        </span>
      </div>
      <span className="sr-only">Open details for {product.title}</span>
    </button>
  )
}