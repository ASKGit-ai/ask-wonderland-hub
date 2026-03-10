import { motion } from "framer-motion";
import { TrendingUp, Users, Calendar, DollarSign } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const revenueData = [
  { month: "Jan", revenue: 42000 }, { month: "Feb", revenue: 38000 }, { month: "Mar", revenue: 55000 },
  { month: "Apr", revenue: 47000 }, { month: "May", revenue: 62000 }, { month: "Jun", revenue: 58000 },
];

const customerData = [
  { month: "Jan", customers: 120 }, { month: "Feb", customers: 145 }, { month: "Mar", customers: 160 },
  { month: "Apr", customers: 178 }, { month: "May", customers: 210 }, { month: "Jun", customers: 245 },
];

const stats = [
  { label: "Monthly Revenue", value: "₹58,000", icon: DollarSign, change: "+8.3%" },
  { label: "Total Customers", value: "245", icon: Users, change: "+16.7%" },
  { label: "Appointments", value: "89", icon: Calendar, change: "+12%" },
  { label: "Growth Rate", value: "18.5%", icon: TrendingUp, change: "+2.1%" },
];

export default function BusinessAnalytics() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Business Analytics</h1>
        <p className="text-sm text-muted-foreground">Track your business performance</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{s.label}</span>
              <s.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="mt-2 text-xl font-display font-bold text-foreground">{s.value}</p>
            <span className="text-xs text-primary font-medium">{s.change}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h3 className="text-sm font-display font-semibold text-foreground mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(240, 4%, 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(240, 4%, 46%)" />
              <Tooltip />
              <Bar dataKey="revenue" fill="hsl(239, 84%, 67%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h3 className="text-sm font-display font-semibold text-foreground mb-4">Customer Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={customerData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(240, 4%, 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(240, 4%, 46%)" />
              <Tooltip />
              <Line type="monotone" dataKey="customers" stroke="hsl(239, 84%, 67%)" strokeWidth={2} dot={{ fill: "hsl(239, 84%, 67%)" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
