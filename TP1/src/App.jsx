import Header from "./Header.jsx";
import MainSection from "./MainSection.jsx";
import Footer from "./Footer.jsx";

function App() {
  
  const profile = {
    name: "Jane Doe",
    bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit",
    image: "https://images.unsplash.com/photo-1513721032312-6a18a42c8763?w=152&h=152&fit=crop&crop=faces",
    posts: 4,
    followers: 188,
    folowing: 206
  }

  const posts = [
    {title:"Psychopomp", description:"Japanese Breakfast", image:"https://s3-us-west-2.amazonaws.com/s.cdpn.io/310408/psychopomp-500.jpg"},
    {title:"let's go", description:"In Love With A Ghost", image:"https://s3-us-west-2.amazonaws.com/s.cdpn.io/310408/lets-go-500.jpg"},
    {title:"The Beautiful Game", description:"Vulfpeck", image:"https://s3-us-west-2.amazonaws.com/s.cdpn.io/310408/beautiful-game-500.jpg"},
    {title:"Jane Doe", description:"Converge", image:"https://s3-us-west-2.amazonaws.com/s.cdpn.io/310408/jane-doe-500.jpg"},
  ]

  return (
    <>
    <Header/>
    <MainSection profile={profile} posts={posts}/>
    <Footer/>
    </>
  )
}

export default App
