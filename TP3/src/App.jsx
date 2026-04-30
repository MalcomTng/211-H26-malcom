import { useState, useEffect } from 'react'
import CharacterDetail from "./CharacterDetail";
import Spinner from "./Spinner";
import Error from "./Error";
import './App.css'

const API_URL =  https://rickandmortyapi.com/api/character

function App() {
  const [id, setId] = useState(null)
  const [character, setCharacter] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchCharacter() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(`${API_URL}`)
        if (!response.ok) throw Error("Erreur lors de la récupération du personnage")
        const data = await response.json()
        setCharacter(data)
      } catch (error) {
        console.error(error)
        setError(error.message || "Erreur lors de la récupération du personnage")
      } finally {
        setLoading(false)
      }
    };

    fetchCharacter()

  }, [id])

return (
    <div className="main-container">
      <div className="character-browser">
        <header className="controls">
          <button className="nav-button" onClick={() => setId(prev => Math.max(1, prev - 1))}>
            Précedent
          </button>
          <button className="nav-button" onClick={() => setId(prev => prev + 1)}>
            Suivant
          </button>
        </header>
      </div>
    </div>

   
  );

  
}



export default App
