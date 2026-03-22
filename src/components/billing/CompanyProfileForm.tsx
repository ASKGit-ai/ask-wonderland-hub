import { useState } from "react";
import { Building2, Save } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export interface CompanyProfile {
  id?: string;
  company_name: string;
  logo_url: string;
  gst_number: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  website: string;
  upi_id: string;
  bank_name: string;
  bank_account: string;
  bank_ifsc: string;
  terms_and_conditions: string;
  signature_url: string;
  theme_color: string;
}

const defaultProfile: CompanyProfile = {
  company_name: "",
  logo_url: "",
  gst_number: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  phone: "",
  email: "",
  website: "",
  upi_id: "",
  bank_name: "",
  bank_account: "",
  bank_ifsc: "",
  terms_and_conditions: "1. Payment is due within 30 days.\n2. Late payments may incur additional charges.",
  signature_url: "",
  theme_color: "#4F46E5",
};

interface Props {
  profile?: CompanyProfile;
  onSave: (p: CompanyProfile) => void;
  saving?: boolean;
}

export function CompanyProfileForm({ profile, onSave, saving }: Props) {
  const [form, setForm] = useState<CompanyProfile>(profile || defaultProfile);

  const update = (field: keyof CompanyProfile, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
          <Building2 className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-display font-bold text-foreground">Company Profile</h2>
          <p className="text-xs text-muted-foreground">This info appears on your invoices</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Company Name *</Label>
          <Input value={form.company_name} onChange={(e) => update("company_name", e.target.value)} placeholder="ASK Multinational Company" />
        </div>
        <div className="space-y-1.5">
          <Label>GST Number</Label>
          <Input value={form.gst_number} onChange={(e) => update("gst_number", e.target.value)} placeholder="22AAAAA0000A1Z5" />
        </div>
        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="billing@company.com" />
        </div>
        <div className="space-y-1.5">
          <Label>Phone</Label>
          <Input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+91 7249074350" />
        </div>
        <div className="md:col-span-2 space-y-1.5">
          <Label>Address</Label>
          <Input value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="123 Business Park" />
        </div>
        <div className="space-y-1.5">
          <Label>City</Label>
          <Input value={form.city} onChange={(e) => update("city", e.target.value)} placeholder="Mumbai" />
        </div>
        <div className="space-y-1.5">
          <Label>State</Label>
          <Input value={form.state} onChange={(e) => update("state", e.target.value)} placeholder="Maharashtra" />
        </div>
        <div className="space-y-1.5">
          <Label>Pincode</Label>
          <Input value={form.pincode} onChange={(e) => update("pincode", e.target.value)} placeholder="400001" />
        </div>
        <div className="space-y-1.5">
          <Label>Website</Label>
          <Input value={form.website} onChange={(e) => update("website", e.target.value)} placeholder="https://company.com" />
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground mb-3 font-display">Payment Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>UPI ID (for QR payments)</Label>
            <Input value={form.upi_id} onChange={(e) => update("upi_id", e.target.value)} placeholder="company@upi" />
          </div>
          <div className="space-y-1.5">
            <Label>Bank Name</Label>
            <Input value={form.bank_name} onChange={(e) => update("bank_name", e.target.value)} placeholder="State Bank of India" />
          </div>
          <div className="space-y-1.5">
            <Label>Account Number</Label>
            <Input value={form.bank_account} onChange={(e) => update("bank_account", e.target.value)} placeholder="1234567890" />
          </div>
          <div className="space-y-1.5">
            <Label>IFSC Code</Label>
            <Input value={form.bank_ifsc} onChange={(e) => update("bank_ifsc", e.target.value)} placeholder="SBIN0001234" />
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground mb-3 font-display">Customization</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Brand Color</Label>
            <div className="flex gap-2">
              <input type="color" value={form.theme_color} onChange={(e) => update("theme_color", e.target.value)} className="h-10 w-10 rounded border border-input cursor-pointer" />
              <Input value={form.theme_color} onChange={(e) => update("theme_color", e.target.value)} className="flex-1" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Logo URL</Label>
            <Input value={form.logo_url} onChange={(e) => update("logo_url", e.target.value)} placeholder="https://..." />
          </div>
          <div className="md:col-span-2 space-y-1.5">
            <Label>Terms & Conditions</Label>
            <Textarea value={form.terms_and_conditions} onChange={(e) => update("terms_and_conditions", e.target.value)} rows={3} />
          </div>
        </div>
      </div>

      <Button onClick={() => onSave(form)} disabled={saving || !form.company_name} className="w-full md:w-auto">
        <Save className="h-4 w-4 mr-2" />
        {saving ? "Saving..." : "Save Profile"}
      </Button>
    </div>
  );
}
