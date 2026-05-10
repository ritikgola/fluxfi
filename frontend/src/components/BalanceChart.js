import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

function BalanceChart({ data }) {

  // ✅ Prevent crash
  if (!data || data.length === 0) {
    return <p style={{ textAlign: "center" }}>No data yet</p>;
  }

  return (
    <LineChart width={320} height={200} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="balance" />
    </LineChart>
  );
}

export default BalanceChart;