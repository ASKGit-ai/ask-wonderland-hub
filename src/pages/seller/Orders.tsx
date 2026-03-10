import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ShoppingCart, Eye, Truck } from "lucide-react";

const orders = [
  { id: "ORD-20260310-abc1", customer: "Rahul Sharma", email: "rahul@email.com", phone: "+91 98765 43210", product: "React Mastery Book", qty: 1, amount: 499, status: "pending", address: "123, MG Road, Bangalore 560001", payment: "paid", date: "2026-03-10" },
  { id: "ORD-20260309-def2", customer: "Priya Patel", email: "priya@email.com", phone: "+91 87654 32109", product: "UI Kit Bundle", qty: 1, amount: 1299, status: "processing", address: "45, Park Street, Kolkata 700016", payment: "paid", date: "2026-03-09" },
  { id: "ORD-20260308-ghi3", customer: "Amit Kumar", email: "amit@email.com", phone: "+91 76543 21098", product: "Startup Toolkit", qty: 2, amount: 1598, status: "shipped", address: "78, Anna Nagar, Chennai 600040", payment: "paid", date: "2026-03-08" },
  { id: "ORD-20260307-jkl4", customer: "Sneha Reddy", email: "sneha@email.com", phone: "+91 65432 10987", product: "Business Planner", qty: 1, amount: 349, status: "delivered", address: "12, Jubilee Hills, Hyderabad 500033", payment: "paid", date: "2026-03-07" },
];

const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-primary/10 text-primary",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-violet-100 text-violet-700",
  delivered: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-destructive/10 text-destructive",
};

const tabs = ["all", "pending", "processing", "shipped", "delivered"];

export default function Orders() {
  const [tab, setTab] = useState("all");
  const filtered = tab === "all" ? orders : orders.filter((o) => o.status === tab);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Orders</h1>
        <p className="text-muted-foreground">Manage and track your customer orders.</p>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          {tabs.map((t) => (
            <TabsTrigger key={t} value={t} className="capitalize">{t}</TabsTrigger>
          ))}
        </TabsList>

        <Card className="mt-4 shadow-card">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="text-xs font-mono text-muted-foreground">{order.id}</TableCell>
                    <TableCell className="font-medium">{order.customer}</TableCell>
                    <TableCell>{order.product} ×{order.qty}</TableCell>
                    <TableCell className="font-semibold">₹{order.amount}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={statusColors[order.status]}>{order.status}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{order.date}</TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-3.5 w-3.5" /></Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="font-display">Order Details</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-3 text-sm">
                            <div className="grid grid-cols-2 gap-2">
                              <div><span className="text-muted-foreground">Order:</span> {order.id}</div>
                              <div><span className="text-muted-foreground">Date:</span> {order.date}</div>
                              <div><span className="text-muted-foreground">Customer:</span> {order.customer}</div>
                              <div><span className="text-muted-foreground">Phone:</span> {order.phone}</div>
                              <div><span className="text-muted-foreground">Email:</span> {order.email}</div>
                              <div><span className="text-muted-foreground">Payment:</span> {order.payment}</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Address:</span>
                              <p className="mt-1">{order.address}</p>
                            </div>
                            <div className="border-t border-border pt-3 flex justify-between items-center">
                              <div>
                                <p className="font-medium">{order.product} × {order.qty}</p>
                                <p className="text-lg font-bold text-foreground">₹{order.amount}</p>
                              </div>
                              <Badge variant="secondary" className={statusColors[order.status]}>{order.status}</Badge>
                            </div>
                            {order.status === "pending" && (
                              <Button className="w-full"><Truck className="h-4 w-4 mr-2" /> Mark as Processing</Button>
                            )}
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}
