
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const applicationData = [
  { month: "Jan", applications: 3 },
  { month: "Feb", applications: 5 },
  { month: "Mar", applications: 4 },
  { month: "Apr", applications: 7 },
  { month: "May", applications: 6 },
  { month: "Jun", applications: 9 },
];

export default function ApplicationChart() {
  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={applicationData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar
            dataKey="applications"
            fill="#6956e8"
            radius={[6, 6, 0, 0]}
            barSize={35}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
