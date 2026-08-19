const SizeButtons = ({ increaseFontSize, decreaseFontSize }) => {
  return (
    <div className="size-buttons">
      <button onClick={decreaseFontSize}>−</button>
      <button onClick={increaseFontSize}>+</button>
    </div>
  )
}

export default SizeButtons
