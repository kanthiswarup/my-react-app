import Card from "./Card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
  { name: "Jan", users: 200 },
  { name: "Feb", users: 300 },
  { name: "Mar", users: 500 },
  { name: "Apr", users: 700 },
  { name: "May", users: 600 },
  { name: "Jun", users: 900 },
];

export default function Dashboard() {
  return (
    <div>
      <div className="cards">
        <Card title="Total Users" value="1200" />
        <Card title="Revenue" value="$25,000" />
        <Card title="Orders" value="320" />
        <Card title="Pending Requests" value="15" />
      </div>

      <h2 style={{ marginTop: "30px" }}>User Growth</h2>

      <div style={{ background: "white", padding: "20px", borderRadius: "10px", marginTop: "10px" }}>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="users" stroke="#2563eb" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

