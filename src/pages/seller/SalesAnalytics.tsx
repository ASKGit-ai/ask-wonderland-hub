import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, ShoppingCart, Users, Star } from "lucide-react";

const dailySales = [
  { day: "Mon", sales: 1200 }, { day: "Tue", sales: 1800 },
  { day: "Wed", sales: 900 }, { day: "Thu", sales: 2400 },
  { day: "Fri", sales: 3100 }, { day: "Sat", sales: 2800 },
  { day: "Sun", sales: 1500 },
];

const monthlySales = [
  { month: "Oct", revenue: 4200 }, { month: "Nov", revenue: 5800 },
  { month: "Dec", revenue: 7200 }, { month: "Jan", revenue: 6100 },
  { month: "Feb", revenue: 8500 }, { month: "Mar", revenue: 9200 },
];

const topProducts = [
  { name: "React Mastery Book", sales: 42, revenue: 20958 },
  { name: "UI Kit Bundle", sales: 28, revenue: 36372 },
  { name: "Startup Toolkit", sales: 35, revenue: 27965 },
  { name: "Business Planner", sales: 18, revenue: 6282 },
];

const categoryData = [
  { name: "Books", value: 40 },
  { name: "Digital", value: 30 },
  { name: "Design", value: 20 },
  { name: "Stationery", value: 10 },
];

const COLORS = ["hsl(var(--primary))", "hsl(var(--destructive))", "hsl(239 84% 80%)", "hsl(var(--muted-foreground))"];

const dailyConfig = { sales: { label: "Sales", color: "hsl(var(--primary))" } };
const monthlyConfig = { revenue: { label: "Revenue", color: "hsl(var(--primary))" } };

export default function SalesAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Sales Analytics</h1>
        <p className="text-muted-foreground">Insights into your sales performance and trends.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Daily Avg", value: "₹1,957", icon: TrendingUp },
          { label: "Total Orders", value: "123", icon: ShoppingCart },
          { label: "Unique Customers", value: "89", icon: Users },
          { label: "Top Rated", value: "4.8★", icon: Star },
        ].map((s) => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="p-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-xl font-display font-bold text-foreground">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display">Daily Sales This Week</CardTitle></CardHeader>
          <CardContent>
            <ChartContainer config={dailyConfig} className="h-[240px] w-full">
              <BarChart data={dailySales}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="sales" fill="var(--color-sales)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display">Monthly Revenue Trend</CardTitle></CardHeader>
          <CardContent>
            <ChartContainer config={monthlyConfig} className="h-[240px] w-full">
              <LineChart data={monthlySales}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="revenue" stroke="var(--color-revenue)" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display">Top Selling Products</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topProducts.map((p, i) => (
                <div key={p.name} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      #{i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.sales} sold</p>
                    </div>
                  </div>
                  <span className="font-semibold">₹{p.revenue.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display">Sales by Category</CardTitle></CardHeader>
          <CardContent className="flex items-center justify-center">
            <ChartContainer config={{}} className="h-[240px] w-full">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
