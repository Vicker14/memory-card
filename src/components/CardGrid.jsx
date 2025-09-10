import '../styles/CardGrid.css'
import Card from './Card'

export default function CardGrid({ pokemonInfo, onCardClick }) {
  return (
    <div className="container">
      <div className="card-grid">
        {pokemonInfo.map((pokemon) => (
          <Card
            className="card"
            key={pokemon.id}
            name={pokemon.name}
            sprite={pokemon.sprite}
            onClick={() => onCardClick(pokemon.id)}
          />
        ))}
      </div>
    </div>
  )
}
