import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Plus, Share2, Eye, Settings, MessageSquare, Mail } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CompanyProfileForm, type CompanyProfile } from "@/components/billing/CompanyProfileForm";
import { InvoicePreview, type InvoiceData } from "@/components/billing/InvoicePreview";
import { CreateInvoiceDialog } from "@/components/billing/CreateInvoiceDialog";
import { exportInvoicePDF, shareViaWhatsApp, shareViaEmail } from "@/lib/pdf-export";
import { toast } from "@/hooks/use-toast";

const defaultCompany: CompanyProfile = {
  company_name: "ASK Multinational Company",
  logo_url: "",
  gst_number: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  phone: "+91 7249074350",
  email: "",
  website: "",
  upi_id: "ask@upi",
  bank_name: "",
  bank_account: "",
  bank_ifsc: "",
  terms_and_conditions: "1. Payment is due within 30 days.\n2. Late payments may incur additional charges.",
  signature_url: "",
  theme_color: "#4F46E5",
};

const sampleInvoices: InvoiceData[] = [
  { id: "1", invoice_number: "INV-20260322-a1b2c3", invoice_date: "2026-03-22", due_date: "2026-04-22", customer_name: "Priya Sharma", customer_email: "priya@email.com", customer_phone: "+91 9876543210", customer_gst: "27AADCS1234A1ZF", customer_address: "Mumbai, MH", items: [{ name: "Consultation", quantity: 2, price: 1250, gst: 450, total: 2950 }], subtotal: 2500, gst_rate: 18, gst_amount: 450, discount: 0, total: 2950, notes: "", status: "paid" },
  { id: "2", invoice_number: "INV-20260321-d3e4f5", invoice_date: "2026-03-21", due_date: "2026-04-21", customer_name: "Rahul Verma", customer_email: "", customer_phone: "+91 9876543211", customer_gst: "", customer_address: "Delhi", items: [{ name: "Service Package", quantity: 1, price: 1800, gst: 324, total: 2124 }], subtotal: 1800, gst_rate: 18, gst_amount: 324, discount: 0, total: 2124, notes: "", status: "pending" },
  { id: "3", invoice_number: "INV-20260319-g6h7i8", invoice_date: "2026-03-19", due_date: "2026-03-19", customer_name: "Vikram Singh", customer_email: "", customer_phone: "", customer_gst: "", customer_address: "", items: [{ name: "Repair", quantity: 1, price: 900, gst: 162, total: 1062 }], subtotal: 900, gst_rate: 18, gst_amount: 162, discount: 0, total: 1062, notes: "", status: "overdue" },
];

const statusColors: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  overdue: "bg-red-100 text-red-700",
};

export default function Billing() {
  const [company, setCompany] = useState<CompanyProfile>(defaultCompany);
  const [invoices, setInvoices] = useState(sampleInvoices);
  const [createOpen, setCreateOpen] = useState(false);
  const [previewInvoice, setPreviewInvoice] = useState<InvoiceData | null>(null);

  const stats = {
    total: invoices.reduce((s, inv) => s + inv.total, 0),
    paid: invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.total, 0),
    pending: invoices.filter((i) => i.status === "pending").reduce((s, i) => s + i.total, 0),
    overdue: invoices.filter((i) => i.status === "overdue").reduce((s, i) => s + i.total, 0),
  };

  const handleCreateInvoice = (inv: InvoiceData) => {
    const newInv = { ...inv, id: String(Date.now()), invoice_number: `INV-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 8)}` };
    setInvoices((prev) => [newInv, ...prev]);
    setCreateOpen(false);
    toast({ title: "Invoice created", description: `Invoice ${newInv.invoice_number} created.` });
  };

  const handleExportPDF = async () => {
    if (!previewInvoice) return;
    await exportInvoicePDF("invoice-preview", `${previewInvoice.invoice_number}.pdf`);
    toast({ title: "PDF downloaded" });
  };

  const handleStatusChange = (id: string, status: string) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, status } : inv)));
    toast({ title: "Status updated" });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Billing & Invoices</h1>
          <p className="text-sm text-muted-foreground">Professional invoicing with GST, QR payments & PDF export</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />New Invoice
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: stats.total, color: "text-foreground" },
          { label: "Paid", value: stats.paid, color: "text-emerald-600" },
          { label: "Pending", value: stats.pending, color: "text-amber-600" },
          { label: "Overdue", value: stats.overdue, color: "text-red-600" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-card)]">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={`mt-1 text-xl font-display font-bold ${s.color}`}>₹{s.value.toLocaleString("en-IN")}</p>
          </motion.div>
        ))}
      </div>

      <Tabs defaultValue="invoices">
        <TabsList>
          <TabsTrigger value="invoices"><FileText className="h-3.5 w-3.5 mr-1.5" />Invoices</TabsTrigger>
          <TabsTrigger value="branding"><Settings className="h-3.5 w-3.5 mr-1.5" />Company Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices">
          <div className="rounded-xl border border-border bg-card shadow-[var(--shadow-card)] overflow-hidden">
            <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-5 py-3 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <span>Customer / Invoice</span><span>Amount</span><span>Date</span><span>Status</span><span>Actions</span>
            </div>
            {invoices.map((inv, i) => (
              <motion.div key={inv.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto_auto] gap-2 md:gap-4 items-center px-5 py-4 border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                <div>
                  <p className="text-sm font-medium text-foreground">{inv.customer_name}</p>
                  <p className="text-xs text-primary">{inv.invoice_number}</p>
                </div>
                <span className="text-sm font-semibold text-foreground">₹{inv.total.toLocaleString("en-IN")}</span>
                <span className="text-sm text-muted-foreground">{inv.invoice_date}</span>
                <select value={inv.status} onChange={(e) => handleStatusChange(inv.id!, e.target.value)}
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium border-0 cursor-pointer ${statusColors[inv.status]}`}>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="overdue">Overdue</option>
                </select>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => setPreviewInvoice(inv)} title="Preview"><Eye className="h-4 w-4" /></Button>
                </div>
              </motion.div>
            ))}
            {invoices.length === 0 && (
              <div className="p-12 text-center text-muted-foreground">
                <FileText className="h-10 w-10 mx-auto mb-3 opacity-40" />
                <p className="text-sm">No invoices yet. Create your first invoice!</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="branding">
          <div className="rounded-xl border border-border bg-card shadow-[var(--shadow-card)] p-6">
            <CompanyProfileForm profile={company} onSave={(p) => { setCompany(p); toast({ title: "Profile saved" }); }} />
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Dialog */}
      <CreateInvoiceDialog open={createOpen} onOpenChange={setCreateOpen} onSave={handleCreateInvoice} />

      {/* Preview Dialog */}
      <Dialog open={!!previewInvoice} onOpenChange={() => setPreviewInvoice(null)}>
        <DialogContent className="max-w-[900px] max-h-[95vh] overflow-y-auto p-0">
          <div className="sticky top-0 z-10 bg-card border-b border-border px-6 py-3 flex items-center justify-between">
            <DialogHeader>
              <DialogTitle className="font-display text-base">{previewInvoice?.invoice_number}</DialogTitle>
            </DialogHeader>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={handleExportPDF}><Download className="h-3.5 w-3.5 mr-1.5" />PDF</Button>
              <Button size="sm" variant="outline" onClick={() => previewInvoice && shareViaWhatsApp(previewInvoice.customer_phone, `Invoice ${previewInvoice.invoice_number} - Amount: ₹${previewInvoice.total}`)}>
                <MessageSquare className="h-3.5 w-3.5 mr-1.5" />WhatsApp
              </Button>
              <Button size="sm" variant="outline" onClick={() => previewInvoice && shareViaEmail(previewInvoice.customer_email, `Invoice ${previewInvoice.invoice_number}`, `Amount: ₹${previewInvoice.total}`)}>
                <Mail className="h-3.5 w-3.5 mr-1.5" />Email
              </Button>
            </div>
          </div>
          <div className="p-6">
            {previewInvoice && <InvoicePreview invoice={previewInvoice} company={company} />}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
