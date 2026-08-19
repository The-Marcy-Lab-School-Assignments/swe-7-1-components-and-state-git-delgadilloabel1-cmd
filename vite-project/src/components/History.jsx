const History = ({ history, clearHistory }) => {
  return (
    <section className="history">
      <h3>History</h3>

      {history.length === 0 ? (
        <p>No languages selected yet.</p>
      ) : (
        <ul>
          {history.map((language, index) => (
            <li key={`${language}-${index}`}>{language}</li>
          ))}
        </ul>
      )}

      <button onClick={clearHistory}>Clear History</button>
    </section>
  )
}

export default History
