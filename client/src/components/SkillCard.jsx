import React, { useState } from 'react'

export default function SkillCard({ skill, onUpdate, onIncStreak, onDelete }) {
  const [progress, setProgress] = useState(skill.progress)

  const bg = `conic-gradient(var(--accent) ${progress * 3.6}deg, rgba(0,0,0,0.08) 0)`

  return (
    <div className="card" data-id={skill._id}>
      <div className="card-head">
        <span className="emoji" aria-label="emoji">{skill.emoji}</span>
        <div className="meta">
          <div className="name">{skill.name}</div>
          <div className="category">{skill.category}</div>
        </div>
        <button className="icon danger" title="Delete" onClick={() => onDelete(skill._id)}>🗑️</button>
      </div>

      <div className="progress-ring" style={{ background: bg }}>
        <div className="progress-inner">
          <div className="progress-text">{progress}%</div>
        </div>
      </div>

      <div className="controls">
        <label>Progress</label>
        <input
          type="range" min="0" max="100" value={progress}
          onChange={e => setProgress(parseInt(e.target.value))}
          onMouseUp={() => onUpdate(skill._id, { progress })}
          onTouchEnd={() => onUpdate(skill._id, { progress })}
        />
        <div className="streak">
          <button className="secondary" onClick={() => onIncStreak(skill._id)}>+1 Day Streak</button>
          <span>🔥 {skill.streak}</span>
        </div>
      </div>
    </div>
  )
}
