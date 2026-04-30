import { useState } from "react"

export default function App() {
  const myFavoriteThings = [myFavoriteThings, setMyFavouriteThings] = useState([])
  const allFavoriteThings = ["💦🌹", "😺", "💡🫖", "🔥🧤", "🟤🎁", 
  "🐴", "🍎🥧", "🚪🔔", "🛷🔔", "🥩🍝"]
  const thingsElements = myFavoriteThings.map(thing => <p key={thing}>{thing}</p>)

  function addFavoriteThing() {
    setMyFavouriteThings(
      prevFavouriteThings => [
        ...prevFavouriteThings, 
        allFavoriteThings[prevFavouriteThings.length]
      ]
    )
  }
  
  return (
    <main>
      <button onClick={addFavoriteThing}>Ajouter</button>
      <section aria-live="polite">
        {thingsElements}
      </section>
    </main>
  )
}


