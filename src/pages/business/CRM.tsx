import { motion } from "framer-motion";
import { Search, Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";

const customers = [
  { id: 1, name: "Priya Sharma", phone: "+91 98765 43210", email: "priya@email.com", city: "Mumbai", visits: 12, spent: "₹24,500" },
  { id: 2, name: "Rahul Verma", phone: "+91 87654 32109", email: "rahul@email.com", city: "Delhi", visits: 8, spent: "₹18,200" },
  { id: 3, name: "Anita Patel", phone: "+91 76543 21098", email: "anita@email.com", city: "Ahmedabad", visits: 23, spent: "₹45,800" },
  { id: 4, name: "Vikram Singh", phone: "+91 65432 10987", email: "vikram@email.com", city: "Pune", visits: 5, spent: "₹8,900" },
  { id: 5, name: "Neha Gupta", phone: "+91 54321 09876", email: "neha@email.com", city: "Bangalore", visits: 15, spent: "₹31,200" },
];

export default function CRM() {
  const [search, setSearch] = useState("");
  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Customer CRM</h1>
        <p className="text-sm text-muted-foreground">Manage your customer relationships</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search customers..."
          className="w-full rounded-lg border border-input bg-card pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                {c.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.city}</p>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2"><Phone className="h-3 w-3" />{c.phone}</div>
              <div className="flex items-center gap-2"><Mail className="h-3 w-3" />{c.email}</div>
            </div>
            <div className="mt-4 flex justify-between border-t border-border pt-3">
              <div><p className="text-xs text-muted-foreground">Visits</p><p className="text-sm font-semibold text-foreground">{c.visits}</p></div>
              <div className="text-right"><p className="text-xs text-muted-foreground">Total Spent</p><p className="text-sm font-semibold text-primary">{c.spent}</p></div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
