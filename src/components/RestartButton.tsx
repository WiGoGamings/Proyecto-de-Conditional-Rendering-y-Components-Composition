type RestartButtonProps = {
  onRestart: () => void
}

function RestartButton({ onRestart }: RestartButtonProps) {
  return (
    <button type="button" className="restart-button" onClick={onRestart}>
      Reiniciar juego
    </button>
  )
}

export default RestartButton
