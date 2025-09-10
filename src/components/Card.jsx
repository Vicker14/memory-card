import { useState } from 'react'
import '../styles/Card.css'

export default function Card(
  {
    name,
    sprite,
    selected,
    onClick
  }) {

  const [isSelected, setIsSelected] = useState(selected);

  const changeSeleted = () => {
    setIsSelected(isSelected ? false : true);
  }

  return (
    <div className="card"
      onClick={onClick}
    >
      <h2>{name}</h2>
      <img className="sprite" src={sprite} alt={name} />
    </div>
  )
}
