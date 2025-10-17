import React, { useEffect, useMemo, useState } from 'react'
import { api } from './api'
import FilterBar from './components/FilterBar.jsx'
import SkillGrid from './components/SkillGrid.jsx'
import SkillFormModal from './components/SkillFormModal.jsx'

export default function App() {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [category, setCategory] = useState('All')
  const [q, setQ] = useState('')

  const categories = useMemo(() => {
    const set = new Set(['All'])
    skills.forEach(s => set.add(s.category))
    return Array.from(set)
  }, [skills])

  async function load() {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (category && category !== 'All') params.append('category', category)
      if (q) params.append('q', q)
      const data = await api(`/api/skills?${params.toString()}`)
      setSkills(data)
      setErr('')
    } catch (e) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [category, q])

  async function createSkill(values) {
    await api('/api/skills', { method: 'POST', body: JSON.stringify(values) })
    setShowModal(false)
    await load()
  }

  async function updateSkill(id, patch) {
    // get current, then put merged
    const current = skills.find(s => s._id === id)
    const updated = { ...current, ...patch }
    await api(`/api/skills/${id}`, { method: 'PUT', body: JSON.stringify(updated) })
    await load()
  }

  async function incrementStreak(id) {
    await api(`/api/skills/${id}/increment-streak`, { method: 'PATCH' })
    await load()
  }

  async function deleteSkill(id) {
    const card = document.querySelector(`[data-id="${id}"]`)
    if (card) {
      card.classList.add('fade-out')
      setTimeout(async () => {
        await api(`/api/skills/${id}`, { method: 'DELETE' })
        await load()
      }, 300) // match CSS animation
    } else {
      await api(`/api/skills/${id}`, { method: 'DELETE' })
      await load()
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <h1>SkillForge</h1>
        <button className="primary" onClick={() => setShowModal(true)}>＋ New Skill</button>
      </header>

      <FilterBar
        categories={categories}
        category={category}
        setCategory={setCategory}
        q={q}
        setQ={setQ}
      />

      {err && <div className="error">{err}</div>}
      {loading ? <div className="loading">Loading…</div> :
        <SkillGrid
          skills={skills}
          onUpdate={updateSkill}
          onDelete={deleteSkill}
          onIncStreak={incrementStreak}
        />
      }

      {showModal && <SkillFormModal onClose={() => setShowModal(false)} onSubmit={createSkill} />}
      <footer className="footer"></footer>
    </div>
  )
}
