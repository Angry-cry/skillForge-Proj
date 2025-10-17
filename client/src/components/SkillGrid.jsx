import React from 'react'
import SkillCard from './SkillCard.jsx'

export default function SkillGrid({ skills, onUpdate, onIncStreak, onDelete }) {
  if (!skills.length) return <div className="empty">No skills yet. Click “＋ New Skill”.</div>
  return (
    <div className="grid">
      {skills.map(s => (
        <SkillCard key={s._id} skill={s} onUpdate={onUpdate} onIncStreak={onIncStreak} onDelete={onDelete} />
      ))}
    </div>
  )
}
