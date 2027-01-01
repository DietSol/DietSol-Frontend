import { useState } from "react";
import {
  Search,
  Bell,
  CalendarDays,
  Users,
  Stethoscope,
  CreditCard,
  ShoppingBag
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";

const statistics = [
  { title: "Total clients", value: "1,248", icon: Users, color: "bg-pink-100 text-pink-600" },
  { title: "Professionals", value: "36", icon: Stethoscope, color: "bg-purple-100 text-purple-600" },
  { title: "Active plans", value: "874", icon: CreditCard, color: "bg-amber-100 text-amber-600" },
  { title: "Orders this month", value: "312", icon: ShoppingBag, color: "bg-sky-100 text-sky-600" },
];

const registrationData = [
  { month: "Jul", clients: 35 },
  { month: "Aug", clients: 48 },
  { month: "Sep", clients: 44 },
  { month: "Oct", clients: 66 },
  { month: "Nov", clients: 78 },
  { month: "Dec", clients: 95 },
];

const orderData = [
  { month: "Jul", orders: 35 },
  { month: "Aug", orders: 48 },
  { month: "Sep", orders: 40 },
  { month: "Oct", orders: 60 },
  { month: "Nov", orders: 70 },
  { month: "Dec", orders: 85 },
];

const planData = [
  { name: "Active", value: 48 },
  { name: "Pending", value: 22 },
  { name: "Draft", value: 18 },
  { name: "Done", value: 12 },
];

const colors = ["#8064DC", "#F2AE27", "#31B5E8", "#EC69A8"];

const recentClients = [
  { name: "Vishnu Raj", professional: "Dr Anjali Nair", plan: "Weight management", status: "Active", date: "22 Dec 2026" },
  { name: "Anjali Menon", professional: "Dr Priya Rao", plan: "Weight loss", status: "Pending review", date: "21 Dec 2026" },
  { name: "Rahul Nair", professional: "Dr Priya Rao", plan: "Blood sugar support", status: "Active", date: "19 Dec 2026" },
  { name: "Meera Thomas", professional: "Dr Anjali Nair", plan: "Muscle gain", status: "New", date: "18 Dec 2026" },
];

function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredClients = recentClients.filter((client) => {
  const matchesSearch = [
    client.name,
    client.professional,
    client.plan
  ].join(" ").toLowerCase().includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === "All" || client.status === statusFilter;

  return matchesSearch && matchesStatus;
});
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#172B24]">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Overview of clients, plans and orders
          </p>
        </div>

        <div className="flex gap-3">
          <button className="border border-[#117B55] text-[#117B55] px-6 py-2 rounded-full">
            Export
          </button>
          
        </div>
      </div>
      {/* Search and Filter Bar */}
    <div className="bg-white border rounded-xl p-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">

      <div className="relative flex-1">
        <Search
          size={19}
          className="absolute left-3 top-3 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search clients, professionals or plans..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-green-600"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded-lg px-4 py-2.5 bg-white"
        >
          <option value="All">All statuses</option>
          <option value="Active">Active</option>
          <option value="Pending review">Pending review</option>
          <option value="New">New</option>
        </select>

        <button className="border rounded-lg px-4 py-2.5 flex items-center gap-2">
          <CalendarDays size={18} />
          This month
        </button>

        <button className="border rounded-lg p-2.5">
          <Bell size={19} />
        </button>
      </div>
    </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="bg-white border rounded-xl p-5 flex items-center gap-4">
              <div className={`p-3 rounded-lg ${item.color}`}>
                <Icon size={25} />
              </div>

              <div>
                <p className="text-sm text-gray-600">{item.title}</p>
                <h2 className="text-3xl font-bold text-[#172B24]">
                  {item.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        <div className="bg-white border rounded-xl p-5 xl:col-span-1">
          <h3 className="font-bold text-lg">New clients</h3>
          <p className="text-sm text-gray-500 mb-5">Last 6 months</p>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={registrationData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis hide />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="clients"
                  stroke="#8064DC"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border rounded-xl p-5 xl:col-span-1">
          <h3 className="font-bold text-lg">Orders</h3>
          <p className="text-sm text-gray-500 mb-5">Last 6 months</p>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={orderData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="orders" fill="#F17EBB" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <h3 className="font-bold text-lg">Plans by status</h3>

          <div className="h-56 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={planData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  {planData.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            {planData.map((item, index) => (
              <span key={item.name} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: colors[index] }}
                />
                {item.name} {item.value}%
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Recent clients */}
      <div className="bg-white border rounded-xl p-5 overflow-x-auto">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-lg font-bold">Recent clients</h3>
          <button className="border border-[#117B55] text-[#117B55] px-5 py-2 rounded-full text-sm">
            View all
          </button>
        </div>

        <table className="w-full text-sm text-left min-w-[650px]">
          <thead className="text-[#117B55] border-b">
            <tr>
              <th className="py-3">Client</th>
              <th>Professional</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Joined</th>
            </tr>
          </thead>

          <tbody>
            {filteredClients.map((client) => (
              <tr key={client.name} className="border-b last:border-0">
                <td className="py-4">{client.name}</td>
                <td>{client.professional}</td>
                <td>{client.plan}</td>
                <td>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs">
                    {client.status}
                  </span>
                </td>
                <td>{client.date}</td>
              </tr>
            ))}
            {filteredClients.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-gray-500">
                    No matching clients found.
                  </td>
                </tr>
              )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Dashboard;