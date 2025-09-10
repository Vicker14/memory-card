import { useEffect, useState } from 'react'
import '../styles/Card.css'

export default function Card({ name, sprite, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <h2>{name}</h2>
      <img className="sprite" src={sprite} alt={name} />
    </div>
  )
}
