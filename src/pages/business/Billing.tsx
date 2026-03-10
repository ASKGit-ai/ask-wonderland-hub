import { motion } from "framer-motion";
import { FileText, Download, Plus, IndianRupee } from "lucide-react";

const invoices = [
  { id: "INV-001", customer: "Priya Sharma", amount: "₹2,500", date: "Mar 8, 2026", status: "paid" },
  { id: "INV-002", customer: "Rahul Verma", amount: "₹1,800", date: "Mar 7, 2026", status: "pending" },
  { id: "INV-003", customer: "Anita Patel", amount: "₹5,200", date: "Mar 5, 2026", status: "paid" },
  { id: "INV-004", customer: "Vikram Singh", amount: "₹900", date: "Mar 4, 2026", status: "overdue" },
  { id: "INV-005", customer: "Neha Gupta", amount: "₹3,100", date: "Mar 2, 2026", status: "paid" },
];

const statusColors: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  overdue: "bg-red-100 text-red-700",
};

export default function Billing() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Billing & Invoices</h1>
          <p className="text-sm text-muted-foreground">Generate and manage invoices</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
          <Plus className="h-4 w-4" />New Invoice
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Revenue", value: "₹4,52,300", sub: "This month" },
          { label: "Pending", value: "₹12,400", sub: "3 invoices" },
          { label: "Overdue", value: "₹2,800", sub: "1 invoice" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card p-4 shadow-card">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-xl font-display font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        <div className="grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 px-5 py-3 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider">
          <span>Invoice</span><span>Customer</span><span>Amount</span><span>Date</span><span>Status</span><span></span>
        </div>
        {invoices.map((inv, i) => (
          <motion.div key={inv.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
            className="grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 items-center px-5 py-4 border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
            <span className="text-sm font-medium text-primary">{inv.id}</span>
            <span className="text-sm text-foreground">{inv.customer}</span>
            <span className="text-sm font-semibold text-foreground">{inv.amount}</span>
            <span className="text-sm text-muted-foreground">{inv.date}</span>
            <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[inv.status]}`}>{inv.status}</span>
            <button className="text-muted-foreground hover:text-foreground"><Download className="h-4 w-4" /></button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
