import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const citationData = [
  { year: 2019, citations: 73 },
  { year: 2020, citations: 131 },
  { year: 2021, citations: 277 },
  { year: 2022, citations: 438 },
  { year: 2023, citations: 585 },
  { year: 2024, citations: 964 },
  { year: 2025, citations: 1498 },
];

const stats = [
  { label: "Total citations", value: 4824 },
  { label: "h-index", value: 37 },
  { label: "i10-index", value: 79 },
];

const scholarUrl =
  "https://scholar.google.com/citations?user=WNCf7lIAAAAJ&hl";

export function PublicationStats() {
  return (
    <section>
      <dl className="mb-10 flex flex-wrap gap-x-16 gap-y-6">
        {stats.map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-sm text-gray-600">{label}</dt>
            <dd className="text-3xl font-bold text-primary">
              {value.toLocaleString("en-US")}
            </dd>
          </div>
        ))}
      </dl>

      <h2 className="mb-6">Citations per year</h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={citationData} margin={{ top: 8, right: 24 }}>

              <CartesianGrid
                stroke="#d1d5db"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="year"
                stroke="#6b7280"
                tick={{ fontSize: 14 }}
              />

              <YAxis
                stroke="#6b7280"
                tick={{ fontSize: 14 }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #d1d5db",
                  borderRadius: 8,
                }}
              />

              <Line
                type="monotone"
                dataKey="citations"
                stroke="var(--color-secondary)"
                strokeWidth={2}
                dot={{
                  r: 5,
                  fill: "var(--color-secondary)",
                }}
              />

            </LineChart>
          </ResponsiveContainer>

      {/* Footer */}
      <p className="mt-4 text-sm text-gray-600">
        Sourced from{" "}
        <a
          href={scholarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:underline"
        >
          Google Scholar
        </a>
        {" "}· Updated manually ·{" "}
        <a
          href={scholarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:underline"
        >
          View full profile ↗
        </a>
      </p>

    </section>
  );
}
