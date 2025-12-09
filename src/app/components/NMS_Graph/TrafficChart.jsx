import React from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, Legend,
  ResponsiveContainer, CartesianGrid
} from "recharts";

export default function TrafficChart({ data, dsNames, yLabel }) {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
        <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" />

       <XAxis
  dataKey="displayTime"
  label={{ value: "Time", position: "insideBottom", offset: -5, }}
/>


        <YAxis
          tickFormatter={(v) => v?.toFixed(2)}
          tick={{ fontSize: 12 }}
          label={{
            value: yLabel,
            angle: -90,
            offset: 10,
            position: "insideLeft"
          }}
          domain={["auto", "auto"]}
        />

        <Tooltip
          labelFormatter={(ts) => new Date(ts).toLocaleString()}
        />

        <Legend verticalAlign="top" height={36} />

        <Line
          type="monotone"
          dataKey={dsNames[0]}
          stroke="#00aa00"
          dot={false}
          connectNulls={true}
        />

        <Line
          type="monotone"
          dataKey={dsNames[1]}
          stroke="#0000aa"
          dot={false}
          connectNulls={true}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
