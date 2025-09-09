import './styles/App.css'
import CardGrid from './components/CardGrid'
import { useEffect, useState } from 'react'

export default function App() {
  const pokemonNames = [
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
    'arceus'
  ]

  const [pokemonInfo, setPokemonInfo] = useState([]);

  useEffect(() => {
    async function getPokemonSprites() {
      try {
        
        // Generate the queries for each pokemon
        const promises = pokemonNames.map(name => (
          fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
          .then(result => result.json())
        ));

        // Wait for the queries to be resolved
        const results = await Promise.all(promises);

        // Generate the array with the pokemon objects
        setPokemonInfo(
          results.map(item => ({
            id: item.id,
            name: item.name,
            sprite: item.sprites.front_default
          }))
        )
      }
      catch (e) {
        console.error("Error while loading Pokemon:", e)
      }
    };

    getPokemonSprites();
  }, []);

  return (
    <>
      <header>
        <h1>Pokemon memory card game</h1>
        <img className='pokeball' src="../public/pokeball.png" alt="pokeball image" />
      </header>
      <CardGrid pokemonInfo={pokemonInfo}/>
    </>
  )
}
