import { useState } from 'react'
import InputNumber from './InputNumber'
import Message from './Message'
import RestartButton from './RestartButton'
import './Game.css'

const getRandomNumber = () => Math.floor(Math.random() * 100) + 1

function Game() {
  const [targetNumber, setTargetNumber] = useState<number>(getRandomNumber)
  const [inputValue, setInputValue] = useState('')
  const [message, setMessage] = useState('Adivina un numero entre 1 y 100')
  const [attempts, setAttempts] = useState(0)
  const [isGameWon, setIsGameWon] = useState(false)

  const handleGuess = () => {
    const parsedValue = Number(inputValue)

    if (!Number.isInteger(parsedValue) || parsedValue < 1 || parsedValue > 100) {
      setMessage('Ingresa un numero valido entre 1 y 100')
      return
    }

    setAttempts((previousAttempts) => previousAttempts + 1)

    if (parsedValue === targetNumber) {
      setIsGameWon(true)
      setMessage('Correcto! Adivinaste el numero.')
    } else {
      setMessage(parsedValue < targetNumber ? 'El numero es mayor' : 'El numero es menor')
    }

    setInputValue('')
  }

  const handleRestart = () => {
    setTargetNumber(getRandomNumber())
    setInputValue('')
    setMessage('Adivina un numero entre 1 y 100')
    setAttempts(0)
    setIsGameWon(false)
  }

  return (
    <section className="game-card" aria-live="polite">
      <h1>Adivina el Numero</h1>
      <p className="game-description">Escribe un numero del 1 al 100 y descubre cual es.</p>

      <InputNumber
        value={inputValue}
        onValueChange={setInputValue}
        onGuess={handleGuess}
        disabled={isGameWon}
      />

      <Message message={message} isGameWon={isGameWon} />

      <p className="attempts">Intentos: {attempts}</p>

      <RestartButton onRestart={handleRestart} />
    </section>
  )
}

export default Game
