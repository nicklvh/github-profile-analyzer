import { useState } from "react";

interface GithubUser {
  login: string;
  avatar_url: string;
  name: string;
  bio: string;
  followers: number;
  following: number;
  public_repos: number;
}

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState<GithubUser | null>(null);

  const onAnalyzeClick = async () => {
    const response = await fetch(`https://api.github.com/users/${username}`);
    const user = await response.json();
    setUserData(user);
  };

  return (
    <>
      <div>
        <h1>Github Profile Analyzer</h1>
        <input
          name="username"
          placeholder="Enter GitHub username"
          type="text"
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={onAnalyzeClick}>Analyze</button>
      </div>
      <h2 className="mt-4">User Profile</h2>
      {userData && (
        <div className="mt-4 p-4 border rounded shadow">
          <img src={userData.avatar_url} className="w-24 h-24 rounded-full" />
          <h2 className="text-xl font-semibold">{userData.name}</h2>
          <p className="text-gray-500">@{userData.login}</p>
          <p>{userData.bio}</p>
          <p>
            Followers: {userData.followers} | Following: {userData.following}
          </p>
          <p>Public Repos: {userData.public_repos}</p>
        </div>
      )}
    </>
  );
}

export default App;
