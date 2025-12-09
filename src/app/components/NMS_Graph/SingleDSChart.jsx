import React from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from "recharts";

export default function SingleDSChart({ data, dsNames, yLabel }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
        <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" />

        <XAxis
  dataKey="displayTime"
  label={{ value: "Time", position: "insideBottom", offset: -5}}
/>


        <YAxis
          tickFormatter={(v) => v?.toFixed(2)}
          label={{
            value: yLabel,
            angle: -90,
            offset: 10,
            position: "insideLeft"
          }}
          domain={["auto", "auto"]}
        />

        <Tooltip labelFormatter={(ts) => new Date(ts).toLocaleString()} />

        <Line
          type="monotone"
          dataKey={dsNames[0]}
          stroke="#ff6600"
          dot={false}
          connectNulls={true}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
