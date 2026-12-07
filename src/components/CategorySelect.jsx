const pretty = (slug) =>
  slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")

export default function CategorySelect({ categories, value, onChange }) {
  return (
    <label className="block text-sm font-medium text-stone-700 sm:w-64">
      Category
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-stone-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-200"
      >
        <option value="">All categories</option>
        {categories.map((slug) => (
          <option key={slug} value={slug}>
            {pretty(slug)}
          </option>
        ))}
      </select>
    </label>
  )
}