const languages = [
  'Spanish',
  'Haitian Creole',
  'Portuguese',
  'French',
  'Japanese',
]

const LanguageButtons = ({ language, onLanguageChange }) => {
  return (
    <div className="language-buttons">
      {languages.map((languageName) => (
        <button
          key={languageName}
          className={language === languageName ? 'active' : ''}
          onClick={() => onLanguageChange(languageName)}
        >
          {languageName}
        </button>
      ))}
    </div>
  )
}

export default LanguageButtons
