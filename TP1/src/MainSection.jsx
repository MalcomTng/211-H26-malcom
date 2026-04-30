import "./MainSection.css"
import ProfileSection from "./ProfileSection"
import CardList from "./CardList"

function MainSection({profile, posts}) {

    return(
        <main>
            <ProfileSection profile ={profile}/>
            <CardList posts ={posts}/>
        </main>
    )
}
export default MainSection
