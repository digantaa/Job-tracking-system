import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

export default function Analytics({ data }) {
  const stageData = data.byStage.map(x => ({ name: x.status, value: x.count }));
  const roleData = data.byRole.map(x => ({ name: x.role, value: x.count }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="space-y-4">
      {/* Average Experience */}
      <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border">
        <div className="text-sm opacity-70">Average Experience</div>
        <div className="text-3xl font-bold">{data.avgExperience?.toFixed(1) ?? '0.0'} yrs</div>
      </div>

      {/* Stage Pie Chart */}
      <div className="p-4 rounded-2xl bg-white">
        <div className="text-sm opacity-70 mb-2">Applications by Stage</div>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={stageData} dataKey="value" nameKey="name" outerRadius={80} fill="#8884d8" label>
              {stageData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Role Bar Chart */}
      <div className="p-4 rounded-2xl bg-white">
        <div className="text-sm opacity-70 mb-2">Applications by Role</div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={roleData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
