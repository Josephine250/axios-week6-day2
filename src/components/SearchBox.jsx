export default function SearchBox({ value, onChange }) {
  return (
    <label className="block flex-1 text-sm font-medium text-stone-700">
      Search products
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. phone, mascara, laptop"
        className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-200"
      />
    </label>
  )
}