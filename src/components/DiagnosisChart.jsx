// components/DiagnosisChart.jsx
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function DiagnosisChart({ data }) {
  const formatted = data.map((item) => ({
    name: item.month,
    systolic: item.blood_pressure.systolic.value,
    diastolic: item.blood_pressure.diastolic.value,
  }));

  return (
    <div className="card chart">
      <h3>Blood Pressure</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={formatted}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="systolic"
            stroke="#E66FD2"
            strokeWidth={3}
          />
          <Line
            type="monotone"
            dataKey="diastolic"
            stroke="#7B61FF"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
