const GreetingDisplay = ({ language, fontSize, greetings }) => {
  return (
    <h2 className="greeting" style={{ fontSize: `${fontSize}px` }}>
      {greetings[language]}
    </h2>
  )
}

export default GreetingDisplay
