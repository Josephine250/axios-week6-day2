import { dummy } from "./client"

export async function getProducts({ limit = 12, skip = 0, signal } = {}) {
  const { data } = await dummy.get("/products", { params: { limit, skip }, signal })
  return data // { products, total, skip, limit }
}

export async function searchProducts(q, { limit = 12, skip = 0, signal } = {}) {
  const { data } = await dummy.get("/products/search", { params: { q, limit, skip }, signal })
  return data
}

export async function getProductsByCategory(slug, { limit = 12, skip = 0, signal } = {}) {
  const { data } = await dummy.get(`/products/category/${slug}`, { params: { limit, skip }, signal })
  return data
}

export async function getProduct(id, { signal } = {}) {
  const { data } = await dummy.get(`/products/${id}`, { signal })
  return data
}

export async function getCategories({ signal } = {}) {
  const { data } = await dummy.get("/products/category-list", { signal })
  return data // array of slugs
}

// One entry point for the grid: search wins over category, category wins over "all"
export function listProducts({ search, category, skip = 0, limit = 12, signal }) {
  if (search) return searchProducts(search, { limit, skip, signal })
  if (category) return getProductsByCategory(category, { limit, skip, signal })
  return getProducts({ limit, skip, signal })
}