import '../styles/CardGrid.css'
import Card from './Card'

export default function CardGrid() {
  const pokemon = [
    'pikachu',
    'charmander',
    'bulbasaur',
    'squirtle',
    'jigglypuff',
    'meowth',
    'psyduck',
    'snorlax',
    'eevee',
    'gengar',
    'machamp',
    'magikarp',
    'alakazam',
    'onix',
    'mewtwo',
  ]
  return (
    <div className='container'>
      <div className='card-grid'>
        {pokemon.map(item => (
          <Card key={item} name={item}/>
        ))}
      </div>      
    </div>
  )
}
