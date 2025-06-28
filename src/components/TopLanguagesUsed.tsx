import { Pie } from "react-chartjs-2";

function TopLanguagesUsed({
  topLanguagesData,
}: {
  topLanguagesData: { labels: string[]; counts: number[] };
}) {
  return (
    <div className="mt-8 max-w-xl">
      <h2 className="text-lg font-semibold mb-4">Top 10 Languages Used</h2>
      <Pie
        data={{
          labels: topLanguagesData.labels,
          datasets: [
            {
              data: topLanguagesData.counts,
              backgroundColor: [
                "#f87171",
                "#60a5fa",
                "#34d399",
                "#fbbf24",
                "#a78bfa",
                "#f472b6",
                "#10b981",
                "#c084fc",
                "#facc15",
                "#38bdf8",
              ],
            },
          ],
        }}
      />
    </div>
  );
}

export default TopLanguagesUsed;
