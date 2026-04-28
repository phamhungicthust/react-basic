import Content from "./Content";
import './App.css';
import { useContext } from 'react'
import { ThemeContext } from "./ThemeContext";

// Context
// Component A => component B => component C => ....=> component Y

// useContent   component A => component Y
// 1. Create context
// 2. Provider
// 3. Consumer

function App() {
  const context = useContext(ThemeContext)

  return (
      <div>
        <button onClick={context.toggleTheme}>Toggle theme</button>
        <Content/>
      </div>
  );  
}

export default App;
