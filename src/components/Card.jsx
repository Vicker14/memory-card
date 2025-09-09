import '../styles/Card.css'

export default function Card({ name, sprite }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <img className="sprite" src={sprite} alt={name} />
    </div>
  )
}
