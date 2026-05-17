import StatCard from "../components/StatCard"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"

function DashboardPage({ products, orders, tables }) {
  const totalProducts = products.length
  const totalOrders = orders.length
  const totalTables = tables.length

  const totalRevenue = orders.reduce(
    (total, order) => total + order.total,
    0
  )

  const availableTables = tables.filter(
    (table) => table.status === "Available"
  ).length

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length

  const chartData = [
    {
      name: "Products",
      value: totalProducts,
    },
    {
      name: "Orders",
      value: totalOrders,
    },
    {
      name: "Tables",
      value: totalTables,
    },
  ]

  return (
    <div>
      <h1 className="mb-4">Dashboard</h1>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <StatCard title="Total Products" value={totalProducts} />
        </div>

        <div className="col-md-4">
          <StatCard title="Total Orders" value={totalOrders} />
        </div>

        <div className="col-md-4">
          <StatCard title="Total Tables" value={totalTables} />
        </div>

        <div className="col-md-4">
          <StatCard title="Total Revenue" value={`₺${totalRevenue}`} />
        </div>

        <div className="col-md-4">
          <StatCard title="Available Tables" value={availableTables} />
        </div>

        <div className="col-md-4">
          <StatCard title="Pending Orders" value={pendingOrders} />
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h4 className="mb-4">System Overview</h4>

          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="value"
                  fill="#0d6efd"
                  radius={[10, 10, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage