import {useState} from "react"
//exercice 1 
/*export default function App() {
    const [unreadMessages, setUnreadMessages] = useState(["a", "b"])
    
    return (
        <div>
          {unreadMessages.length > 0 && (
            <h1>Vous avez {unreadMessages.length} messages non lus!</h1>
          )}
        </div>
    )
}*/
  //exercice 2
  /*export default function App() {
    const [unreadMessages, setUnreadMessages] = useState([])
    
    return (
        <div>
          {unreadMessages.length > 0 ? (
            <h1>Vous avez {unreadMessages.length} messages non lus!</h1>
          ) : (
            <h1>Vous n'avez pas de message à lire</h1>
          )}
        </div>
    )
}*/
  //exercice 3
  /*export default function App() {
    const [messages, setMessages] = useState(["Salut!", "Ça va ?"])

    function Text() {

      if (messages.length === 0) {
        return "Vous êtes à jour"
    } else if (messages.length === 1) {
        return "Vous avez un messsage non-lu"
    } else {
      return `Vous avez ${messages.length} messages non-lus`
    }
  }
  return (
    <div>
      <h1>{Text()}</h1>
    </div>
  )
}*/

//exercice 4
  function Count(props) {
    return <h2>{props.count}</h2>
  }
  export default function App() {
    const [count, setCount] = useState(0);

    return (
      <div>
        <h1>Mon compteur</h1>
        <Count count={count} />
        <button onClick={() => setCount(count + 1)}>Ajouter</button>
      </div>
    );
  }

  //exercice 5
  
