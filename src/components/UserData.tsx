import type { GithubUser } from "../types";

// This component displays basic user data
function UserData({ user }: { user: GithubUser }) {
  return (
    <div className="mt-4 p-4 border rounded shadow">
      <img src={user.avatar_url} className="w-24 h-24 rounded-full" />
      <h2 className="text-xl font-semibold">{user.name}</h2>
      <p className="text-gray-500">@{user.login}</p>
      <p>{user.bio}</p>
      <p>
        Followers: {user.followers} | Following: {user.following}
      </p>
      <p>Public Repos: {user.public_repos}</p>
    </div>
  );
}

export default UserData;
