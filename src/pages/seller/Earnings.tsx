import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line } from "recharts";
import { DollarSign, TrendingUp, Wallet, ArrowDownToLine } from "lucide-react";

const revenueData = [
  { month: "Oct", revenue: 4200, commission: 840 },
  { month: "Nov", revenue: 5800, commission: 1160 },
  { month: "Dec", revenue: 7200, commission: 1440 },
  { month: "Jan", revenue: 6100, commission: 1220 },
  { month: "Feb", revenue: 8500, commission: 1700 },
  { month: "Mar", revenue: 9200, commission: 1840 },
];

const payouts = [
  { id: "PAY-001", date: "2026-03-05", amount: 6800, method: "Bank Transfer", status: "completed" },
  { id: "PAY-002", date: "2026-02-28", amount: 5440, method: "UPI", status: "completed" },
  { id: "PAY-003", date: "2026-02-15", amount: 4160, method: "Bank Transfer", status: "completed" },
  { id: "PAY-004", date: "2026-03-10", amount: 7360, method: "Bank Transfer", status: "pending" },
];

const chartConfig = {
  revenue: { label: "Revenue", color: "hsl(var(--primary))" },
  commission: { label: "Commission", color: "hsl(var(--destructive))" },
};

const statusColors: Record<string, string> = {
  completed: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  processing: "bg-blue-100 text-blue-700",
  failed: "bg-destructive/10 text-destructive",
};

const stats = [
  { label: "Total Earnings", value: "₹41,000", icon: DollarSign },
  { label: "This Month", value: "₹9,200", icon: TrendingUp },
  { label: "Pending Payout", value: "₹7,360", icon: Wallet },
  { label: "Total Payouts", value: "₹16,400", icon: ArrowDownToLine },
];

export default function Earnings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Earnings & Payouts</h1>
        <p className="text-muted-foreground">Track your revenue, commission, and payout history.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="text-xl font-display font-bold text-foreground">{s.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display">Revenue vs Commission</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="revenue" fill="var(--color-revenue)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="commission" fill="var(--color-commission)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Platform commission: 20% · Your earnings: 80%
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display">Payout History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payout ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payouts.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{p.id}</TableCell>
                  <TableCell>{p.date}</TableCell>
                  <TableCell className="font-semibold">₹{p.amount.toLocaleString()}</TableCell>
                  <TableCell>{p.method}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={statusColors[p.status]}>{p.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
