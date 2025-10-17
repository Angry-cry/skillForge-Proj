import React, { useEffect, useRef, useState } from 'react'

export default function SkillFormModal({ onClose, onSubmit }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Learning')
  const [emoji, setEmoji] = useState('📚')
  const [progress, setProgress] = useState(0)
  const dialogRef = useRef(null)

  useEffect(() => {
    function onKey(e){ if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit({ name, category, emoji, progress })
  }

  const EMOJIS = ['📚','🎸','💻','🧠','🏃','🧪','🎨','🗣️','🧘','🍳','🎯','✍️','🧩','🛠️','🧵','🎹']

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} ref={dialogRef}>
        <header className="modal-head">
          <h2>New Skill</h2>
          <button className="icon" onClick={onClose}>✖</button>
        </header>
        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label>Name</label>
            <input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g., JavaScript" />
          </div>
          <div className="field">
            <label>Category</label>
            <input required value={category} onChange={e => setCategory(e.target.value)} placeholder="e.g., Programming" />
          </div>
          <div className="field">
            <label>Emoji</label>
            <div className="emoji-picker">
              {EMOJIS.map(e => (
                <button type="button" key={e} className={emoji===e?'emoji-btn selected':'emoji-btn'} onClick={() => setEmoji(e)}>{e}</button>
              ))}
              <input value={emoji} onChange={e=>setEmoji(e.target.value)} className="emoji-input" />
            </div>
          </div>
          <div className="field">
            <label>Starting Progress: {progress}%</label>
            <input type="range" min="0" max="100" value={progress} onChange={e => setProgress(parseInt(e.target.value))} />
          </div>
          <div className="actions">
            <button type="button" className="secondary" onClick={onClose}>Cancel</button>
            <button className="primary" type="submit">Create</button>
          </div>
        </form>
      </div>
    </div>
  )
}
