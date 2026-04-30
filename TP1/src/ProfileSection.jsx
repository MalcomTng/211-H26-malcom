import "./ProfileSection.css"

function ProfileSection({profile}) {
    return (
        <section className="profile">
            <div className="profile-name-image">
                <img src={profile.image} width="100"/>
                <h2 className="profile-user-name">
                    {profile.name}
                </h2>
            </div>
        <ul className="profile-stats">
            <li>{profile.posts} posts</li>
            <li>{profile.followers} followers</li>
            <li>{profile.following} following</li>
        </ul>
        <p className="profile-bio">
            {profile.bio}
        </p>
        </section>
    )
}
export default ProfileSection