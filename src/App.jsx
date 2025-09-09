import './styles/App.css'
import CardGrid from './components/CardGrid'

export default function App() {
  return (
    <>
      <header>
        <h1>Pokemon memory card game</h1>
        <img src="../public/pokeball.png" alt="pokeball image" />
      </header>
      <CardGrid />
    </>
  )
}
