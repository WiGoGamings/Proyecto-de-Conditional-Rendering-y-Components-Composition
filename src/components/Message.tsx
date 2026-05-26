type MessageProps = {
  message: string
  isGameWon: boolean
}

function Message({ message, isGameWon }: MessageProps) {
  const messageClassName = isGameWon ? 'game-message game-message-success' : 'game-message game-message-hint'

  return <p className={messageClassName}>{message}</p>
}

export default Message
