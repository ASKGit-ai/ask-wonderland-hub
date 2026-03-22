import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";
import type { InvoiceData, InvoiceItem } from "./InvoicePreview";

const emptyItem: InvoiceItem = { name: "", quantity: 1, price: 0, gst: 0, total: 0 };

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (invoice: InvoiceData) => void;
  saving?: boolean;
}

export function CreateInvoiceDialog({ open, onOpenChange, onSave, saving }: Props) {
  const [form, setForm] = useState<InvoiceData>({
    invoice_number: "",
    invoice_date: new Date().toISOString().split("T")[0],
    due_date: "",
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    customer_gst: "",
    customer_address: "",
    items: [{ ...emptyItem }],
    subtotal: 0,
    gst_rate: 18,
    gst_amount: 0,
    discount: 0,
    total: 0,
    notes: "",
    status: "pending",
  });

  const recalc = (items: InvoiceItem[], gstRate: number, discount: number) => {
    const updated = items.map((it) => {
      const base = it.quantity * it.price;
      const gst = (base * gstRate) / 100;
      return { ...it, gst, total: base + gst };
    });
    const subtotal = updated.reduce((s, it) => s + it.quantity * it.price, 0);
    const gstAmount = updated.reduce((s, it) => s + it.gst, 0);
    const total = subtotal + gstAmount - discount;
    return { items: updated, subtotal, gst_amount: gstAmount, total };
  };

  const updateItem = (idx: number, field: keyof InvoiceItem, value: string | number) => {
    const items = [...form.items];
    items[idx] = { ...items[idx], [field]: value };
    const calc = recalc(items, form.gst_rate, form.discount);
    setForm((f) => ({ ...f, ...calc }));
  };

  const addItem = () => setForm((f) => ({ ...f, items: [...f.items, { ...emptyItem }] }));
  const removeItem = (idx: number) => {
    const items = form.items.filter((_, i) => i !== idx);
    const calc = recalc(items.length ? items : [{ ...emptyItem }], form.gst_rate, form.discount);
    setForm((f) => ({ ...f, ...calc }));
  };

  const setGstRate = (rate: number) => {
    const calc = recalc(form.items, rate, form.discount);
    setForm((f) => ({ ...f, gst_rate: rate, ...calc }));
  };

  const setDiscount = (d: number) => {
    const calc = recalc(form.items, form.gst_rate, d);
    setForm((f) => ({ ...f, discount: d, ...calc }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display">Create New Invoice</DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          {/* Customer */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Customer Details</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1"><Label>Name *</Label><Input value={form.customer_name} onChange={(e) => setForm((f) => ({ ...f, customer_name: e.target.value }))} /></div>
              <div className="space-y-1"><Label>GST Number</Label><Input value={form.customer_gst} onChange={(e) => setForm((f) => ({ ...f, customer_gst: e.target.value }))} /></div>
              <div className="space-y-1"><Label>Email</Label><Input value={form.customer_email} onChange={(e) => setForm((f) => ({ ...f, customer_email: e.target.value }))} /></div>
              <div className="space-y-1"><Label>Phone</Label><Input value={form.customer_phone} onChange={(e) => setForm((f) => ({ ...f, customer_phone: e.target.value }))} /></div>
              <div className="col-span-2 space-y-1"><Label>Address</Label><Input value={form.customer_address} onChange={(e) => setForm((f) => ({ ...f, customer_address: e.target.value }))} /></div>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1"><Label>Invoice Date</Label><Input type="date" value={form.invoice_date} onChange={(e) => setForm((f) => ({ ...f, invoice_date: e.target.value }))} /></div>
            <div className="space-y-1"><Label>Due Date</Label><Input type="date" value={form.due_date} onChange={(e) => setForm((f) => ({ ...f, due_date: e.target.value }))} /></div>
          </div>

          {/* Items */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">Items / Services</h3>
              <Button size="sm" variant="outline" onClick={addItem}><Plus className="h-3 w-3 mr-1" />Add Item</Button>
            </div>
            <div className="space-y-2">
              {form.items.map((item, i) => (
                <div key={i} className="grid grid-cols-[1fr_80px_100px_40px] gap-2 items-end">
                  <div className="space-y-1">
                    {i === 0 && <Label className="text-xs">Item Name</Label>}
                    <Input value={item.name} onChange={(e) => updateItem(i, "name", e.target.value)} placeholder="Service / Product" />
                  </div>
                  <div className="space-y-1">
                    {i === 0 && <Label className="text-xs">Qty</Label>}
                    <Input type="number" min={1} value={item.quantity} onChange={(e) => updateItem(i, "quantity", Number(e.target.value))} />
                  </div>
                  <div className="space-y-1">
                    {i === 0 && <Label className="text-xs">Price (₹)</Label>}
                    <Input type="number" min={0} value={item.price} onChange={(e) => updateItem(i, "price", Number(e.target.value))} />
                  </div>
                  <Button size="icon" variant="ghost" onClick={() => removeItem(i)} className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
                </div>
              ))}
            </div>
          </div>

          {/* GST & Discount */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1"><Label>GST Rate (%)</Label><Input type="number" value={form.gst_rate} onChange={(e) => setGstRate(Number(e.target.value))} /></div>
            <div className="space-y-1"><Label>Discount (₹)</Label><Input type="number" value={form.discount} onChange={(e) => setDiscount(Number(e.target.value))} /></div>
          </div>

          {/* Summary */}
          <div className="rounded-lg bg-muted p-4 space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{form.subtotal.toLocaleString("en-IN")}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">GST ({form.gst_rate}%)</span><span>₹{form.gst_amount.toLocaleString("en-IN")}</span></div>
            {form.discount > 0 && <div className="flex justify-between text-emerald-600"><span>Discount</span><span>-₹{form.discount.toLocaleString("en-IN")}</span></div>}
            <div className="flex justify-between font-bold text-base pt-1 border-t border-border"><span>Total</span><span className="text-primary">₹{form.total.toLocaleString("en-IN")}</span></div>
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <Label>Notes</Label>
            <Textarea value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} placeholder="Any additional notes..." rows={2} />
          </div>

          <Button className="w-full" onClick={() => onSave(form)} disabled={saving || !form.customer_name || form.items.every((it) => !it.name)}>
            {saving ? "Creating..." : "Create Invoice"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
