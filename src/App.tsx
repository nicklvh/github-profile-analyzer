import { useState } from "react";
import {
  Chart as ChartJS,
  BarElement,
  LinearScale,
  CategoryScale,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import type { GithubUser, GithubRepo } from "./types";
import UserData from "./components/UserData";
import UserRepos from "./components/UserRepos";
import TopStarredRepos from "./components/TopStarredRepos";
import TopLanguagesUsed from "./components/TopLanguagesUsed";

ChartJS.register(
  BarElement,
  LinearScale,
  CategoryScale,
  ArcElement,
  Tooltip,
  Legend
);

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<Array<GithubRepo>>([]);
  const [topStarredData, setTopStarredData] = useState<{
    names: string[];
    stars: number[];
  }>({
    names: [],
    stars: [],
  });
  const [topLanguagesData, setTopLanguagesData] = useState<{
    labels: string[];
    counts: number[];
  }>({ labels: [], counts: [] });

  const onAnalyzeClick = async () => {
    if (!username) {
      console.error("Username is required");
      return;
    }

    // Fetch user data from GitHub API
    const userResponse = await fetch(
      `https://api.github.com/users/${username}`
    );
    const user: GithubUser | null = await userResponse.json();

    // Check if the user exists, if not reset the state
    if (!userResponse.ok) {
      console.error("Error fetching user data:", user);
      setUserData(null);
      setRepos([]);
      setTopStarredData({ names: [], stars: [] });
      return;
    }
    setUserData(user);

    const reposResponse = await fetch(`${user!.repos_url}?per_page=100`);
    const repos: GithubRepo[] = await reposResponse.json();
    setRepos(repos);

    // Data for the bar chart of top 5 starred repositories
    const topRepos = [...repos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 5);
    const names = topRepos.map((repo) => repo.name);
    const stars = topRepos.map((repo) => repo.stargazers_count);
    setTopStarredData({ names, stars });

    // Data for the pie chart of top 10 languages
    const languageCount: Record<string, number> = {};
    repos.forEach((repo) => {
      if (repo.language) {
        languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
      }
    });

    const sortedLanguages = Object.entries(languageCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    const languageLabels = sortedLanguages.map(([language]) => language);
    const languageCounts = sortedLanguages.map(([, count]) => count);
    setTopLanguagesData({ labels: languageLabels, counts: languageCounts });
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <h1 className="underline text-xl">Github Profile Analyzer</h1>
        <input
          name="username"
          placeholder="Enter GitHub username"
          type="text"
          className="mt-4 p-2 border border-gray-300 rounded w-64"
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={onAnalyzeClick}>Analyze</button>
        <h2 className="mt-4 underline">User Profile</h2>
        {/* {validUser == false && (
          <p className="text-red-500">Please enter a valid GitHub username.</p>
        )} */}
        {userData && <UserData user={userData} />}
        {repos.length > 0 && <UserRepos repos={repos} />}
        <div className="mt-8 flex">
          {topStarredData.names.length > 0 && (
            <TopStarredRepos topStarredData={topStarredData} />
          )}
          {topLanguagesData.labels.length > 0 && (
            <TopLanguagesUsed topLanguagesData={topLanguagesData} />
          )}
        </div>
      </div>
    </>
  );
}

export default App;
