import React from 'react'

export default function FilterBar({ categories, category, setCategory, q, setQ }) {
  return (
    <div className="filterbar">
      <div className="field">
        <label>Category</label>
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="field grow">
        <label>Search</label>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name…" />
      </div>
    </div>
  )
}
