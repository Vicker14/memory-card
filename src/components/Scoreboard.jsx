import '../styles/Scoreboard.css'

export default function Scoreboard({ currentScore, bestScore }) {
  return (
    <div className="scoreboard">
      <h1>Current score: {currentScore}</h1>
      <h1>Best score: {bestScore}</h1>
    </div>
  )
}
