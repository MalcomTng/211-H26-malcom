import "./Card.css"

function Card({post}){
    return(
        <li className="card">
            <img className="card-image" src={post.image}/>
        <div className="card-description">
            <h2>{post.title}</h2>
            <p>{post.description}</p>
        </div>
        </li>
    )
}
export default Card