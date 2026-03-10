import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Package, ShoppingCart, TrendingUp, AlertTriangle } from "lucide-react";

const stats = [
  { label: "Total Earnings", value: "₹24,500", icon: DollarSign, change: "+12%" },
  { label: "Products Listed", value: "18", icon: Package, change: "+3" },
  { label: "Active Orders", value: "7", icon: ShoppingCart, change: "+2" },
  { label: "This Month Revenue", value: "₹8,200", icon: TrendingUp, change: "+18%" },
];

const recentOrders = [
  { id: "ORD-20260310-abc1", customer: "Rahul Sharma", product: "React Mastery Book", amount: "₹499", status: "confirmed" },
  { id: "ORD-20260309-def2", customer: "Priya Patel", product: "UI Kit Bundle", amount: "₹1,299", status: "shipped" },
  { id: "ORD-20260308-ghi3", customer: "Amit Kumar", product: "Startup Toolkit", amount: "₹799", status: "delivered" },
];

const lowStockItems = [
  { name: "Business Planner Notebook", stock: 3, threshold: 5 },
  { name: "Coding Basics for Kids", stock: 2, threshold: 5 },
];

const statusColors: Record<string, string> = {
  pending: "bg-muted text-muted-foreground",
  confirmed: "bg-primary/10 text-primary",
  shipped: "bg-accent text-accent-foreground",
  delivered: "bg-emerald-100 text-emerald-700",
};

export default function SellerDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Seller Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your business overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="text-2xl font-display font-bold text-foreground mt-1">{s.value}</p>
                  <span className="text-xs text-emerald-600 font-medium">{s.change}</span>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-card">
          <CardHeader>
            <CardTitle className="font-display">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{order.product}</p>
                    <p className="text-xs text-muted-foreground">{order.customer} · {order.id}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className={statusColors[order.status]}>{order.status}</Badge>
                    <span className="text-sm font-semibold text-foreground whitespace-nowrap">{order.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowStockItems.map((item) => (
                <div key={item.name} className="rounded-lg border border-destructive/20 bg-destructive/5 p-3">
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-destructive">
                    Only {item.stock} left (threshold: {item.threshold})
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
