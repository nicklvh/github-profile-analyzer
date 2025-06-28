import type { GithubRepo } from "../types";

// This component displays a list of user repositories and their details
function UserRepos({ repos }: { repos: GithubRepo[] }) {
  return (
    <div className="mt-4">
      <h2 className="text-xl font-semibold">Repositories</h2>
      <ul className="list-disc pl-5">
        {repos.map((repo) => (
          <li key={repo.id} className="mt-2">
            <a href={repo.html_url} className="text-blue-600 hover:underline">
              {repo.name}
            </a>
            <p>{repo.description || "No description provided."}</p>
            <p>
              Stars: {repo.stargazers_count} | Forks: {repo.forks_count} |
              Language: {repo.language || "Not specified"}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserRepos;
