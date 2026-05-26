type InputNumberProps = {
  value: string
  onValueChange: (value: string) => void
  onGuess: () => void
  disabled: boolean
}

function InputNumber({ value, onValueChange, onGuess, disabled }: InputNumberProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onGuess()
  }

  return (
    <form className="guess-form" onSubmit={handleSubmit}>
      <input
        type="number"
        min="1"
        max="100"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        placeholder="Escribe un numero"
        disabled={disabled}
        aria-label="Numero para adivinar"
      />
      <button type="submit" disabled={disabled || value.trim() === ''}>
        Probar
      </button>
    </form>
  )
}

export default InputNumber
