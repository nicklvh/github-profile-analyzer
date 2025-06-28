import { Bar } from "react-chartjs-2";

function TopStarredRepos({
  topStarredData,
}: {
  topStarredData: { names: string[]; stars: number[] };
}) {
  return (
    <div className="mt-8 max-w-xl">
      <h2 className="text-lg font-semibold mb-4">Top 5 Starred Repositories</h2>
      <Bar
        data={{
          labels: topStarredData.names,
          datasets: [
            {
              label: "Stars",
              data: topStarredData.stars,
              backgroundColor: "#3b82f6",
            },
          ],
        }}
        options={{
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        }}
      />
    </div>
  );
}

export default TopStarredRepos;
