import './styles/App.css'
import CardGrid from './components/CardGrid'
import { useEffect, useState } from 'react'
import Scoreboard from './components/Scoreboard'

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
    'arceus',
  ]

  const [pokemonInfo, setPokemonInfo] = useState([])
  const [currentScore, setCurrentScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)

  useEffect(() => {
    async function getPokemonSprites() {
      try {
        // Generate the queries for each pokemon
        const promises = pokemonNames.map((name) =>
          fetch(`https://pokeapi.co/api/v2/pokemon/${name}`).then((result) =>
            result.json()
          )
        )

        // Wait for the queries to be resolved
        const results = await Promise.all(promises)

        // Generate the array with the pokemon objects
        setPokemonInfo(
          results.map((item) => ({
            id: item.id,
            name: item.name,
            sprite: item.sprites.front_default,
            selected: false,
          }))
        )
      } catch (e) {
        console.error('Error while loading Pokemon:', e)
      }
    }

    getPokemonSprites()
  }, [])

  function shuffleArray(array) {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  function handleCardClick(id) {
    setPokemonInfo((prev) => {
      const clicked = prev.find((p) => p.id === id)

      if (clicked.selected) {
        setCurrentScore(0)
        return shuffleArray(
          prev.map((p) => ({ ...p, selected: false }))
        )
      } else {
        setCurrentScore(currentScore + 1)
        return shuffleArray(
          prev.map((p) => (p.id === id ? { ...p, selected: true } : p))
        )
      }
    })
  }

  useEffect(() => {
    if (currentScore > bestScore) {
      setBestScore(currentScore)
    }
  }, [currentScore, bestScore])

  return (
    <>
      <header>
        <h1>Pokemon memory card game</h1>
        <img className="pokeball" src="../pokeball.png" alt="pokeball image" />
      </header>
      <main>
        <Scoreboard currentScore={currentScore} bestScore={bestScore} />
        <CardGrid pokemonInfo={pokemonInfo} onCardClick={handleCardClick} />
      </main>
    </>
  )
}
