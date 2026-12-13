import { useState } from 'react'
import useFetch from '../useFetch'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('')
  const categories = useFetch('/products/categories')
  const path = category ? `/products/category/${encodeURIComponent(category)}` : '/products'
  const { data, loading, error } = useFetch(path)

  const visible = (data || [])
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0))

  return (
    <>
      <h1>All products</h1>
      <div className="filters">
        <input aria-label="Search products" placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {(categories.data || []).map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select aria-label="Sort by price" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Default order</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      {loading && <p role="status">Loading products…</p>}
      {error && <p role="alert">{error}</p>}
      {data && visible.length === 0 && <p>No products match your search.</p>}
      <div className="grid">
        {visible.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  )
}
