import { useSelector } from "react-redux";

function Profile() {
  const user = useSelector((state) => state.user);
  const xp = useSelector((state) => state.xp);

  return (
    <div className="profile">
      <h1>Explorer Profile</h1>

      <div className="glass profile-card">
        <h2>{user.email}</h2>

        <p>Rank: Space Cadet</p>

        <div className="xp-bar">
          <div className="xp-fill" style={{ width: `${xp.points}%` }} />
        </div>

        <p>{xp.points} XP</p>
      </div>
    </div>
  );
}

export default Profile;
