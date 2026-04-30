import "./CardList.css"
import Card from "./Card"

function CardList({posts}){
    return(
        <ul className="card-list">
            {posts.map((post, index)=>(<Card key={index} post={post}/>))}
        </ul>
    )
}
export default CardList