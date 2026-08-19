import { useState } from "react";
import GreetingDisplay from "./components/GreetingDisplay";
import LanguageButtons from "./components/LanguageButtons";
import SizeButtons from "./components/SizeButtons";
import ThemeToggle from "./components/ThemeToggle";
import History from "./components/History";

const greetings = {
  English: "Good Morning",
  Spanish: "Buenos días",
  "Haitian Creole": "Bonjou",
  Portuguese: "Bom dia",
  French: "Bonjour",
  Japanese: "おはようございます",
};

const App = () => {
  const [language, setLanguage] = useState("English");
  const [fontSize, setFontSize] = useState(32);
  const [darkMode, setDarkMode] = useState(false);
  const [history, setHistory] = useState([]);

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);

    setHistory((previousHistory) => {
      return [newLanguage, ...previousHistory].slice(0, 5);
    });
  };

  const increaseFontSize = () => {
    setFontSize((currentSize) => Math.min(currentSize + 4, 72));
  };

  const decreaseFontSize = () => {
    setFontSize((currentSize) => Math.max(currentSize - 4, 12));
  };

  const toggleTheme = () => {
    setDarkMode((currentMode) => !currentMode);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <main className={darkMode ? "app dark" : "app"}>
      <div className="container">
        <h1>Multilingual Greeting</h1>

        <SizeButtons
          increaseFontSize={increaseFontSize}
          decreaseFontSize={decreaseFontSize}
        />

        <GreetingDisplay
          language={language}
          fontSize={fontSize}
          greetings={greetings}
        />

        <LanguageButtons
          language={language}
          onLanguageChange={handleLanguageChange}
        />

        <History history={history} clearHistory={clearHistory} />

        <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
      </div>
    </main>
  );
};

export default App;
