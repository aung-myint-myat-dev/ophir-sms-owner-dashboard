
import {
  Cell,
  Pie,
  PieChart,
  Tooltip,
  Legend,
  Label,
  Sector,
} from "recharts";

import ChartCard from "./ChartCard";
import ChartTooltip from "../../../Components/Ui/ChartTooltip";
import { contracts } from "../../../Database/contracts";
import { packages } from "../../../Database/packages";

const COLORS = [
  "rgb(var(--chart-1))",
  "rgb(var(--chart-2))",
  "rgb(var(--chart-3))",
  "rgb(var(--chart-4))",
];

export default function PackageUsageDonutChart() {
  const chartData = packages.map((item, index) => ({
    name: item.name,
    value: contracts.filter((contract) => Number(contract.package_id) === Number(item.id)).length,
    color: COLORS[index % COLORS.length],
  }));
  const totalContracts = chartData.reduce((sum, item) => sum + item.value, 0);

  return (
    <ChartCard
      title="Package Distribution"
      description="Contracts by package"
    >
      <PieChart margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius="55%"
          outerRadius="78%"
          paddingAngle={3}
          stroke="none"
          cornerRadius={4}
          startAngle={90}
          endAngle={-270}
          shape={(props) => (
            <Sector {...props} fill={props.payload.color} />
          )}
        >
        </Pie>

        <Tooltip content={<ChartTooltip />} />

        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{
            fontSize: "11px",
            paddingTop: "15px",
          }}
        />

        <text
          x="50%"
          y="45%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="currentColor"
          fontSize={24}
          fontWeight={700}
        >
          {totalContracts}
        </text>

        <text
          x="50%"
          y="45%"
          dy={23}
          textAnchor="middle"
          fill="currentColor"
          opacity={0.55}
          fontSize={11}
        >
          Contracts
        </text>
      </PieChart>
    </ChartCard>
  );
}
