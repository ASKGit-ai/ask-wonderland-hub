import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Store, CheckCircle, Clock } from "lucide-react";

export default function SellerProfile() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    business_name: "",
    business_address: "",
    bank_account_details: "",
    upi_id: "",
    gst_number: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Profile Submitted",
      description: "Your seller profile has been submitted for verification. You'll be notified once approved.",
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Seller Profile</h1>
        <p className="text-muted-foreground">Set up your seller account to start listing products.</p>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Store className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="font-display">Business Details</CardTitle>
                <CardDescription>Fill in your business information</CardDescription>
              </div>
            </div>
            <Badge variant="secondary" className="gap-1">
              <Clock className="h-3 w-3" /> Pending Verification
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="full_name">Full Name *</Label>
                <Input id="full_name" name="full_name" value={form.full_name} onChange={handleChange} required placeholder="Your full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="seller@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone *</Label>
                <Input id="phone" name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 98765 43210" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="business_name">Business Name *</Label>
                <Input id="business_name" name="business_name" value={form.business_name} onChange={handleChange} required placeholder="Your business name" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="business_address">Business Address *</Label>
              <Textarea id="business_address" name="business_address" value={form.business_address} onChange={handleChange} required placeholder="Full business address" rows={2} />
            </div>

            <div className="border-t border-border pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-3">Payment Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bank_account_details">Bank Account Details</Label>
                  <Input id="bank_account_details" name="bank_account_details" value={form.bank_account_details} onChange={handleChange} placeholder="Account number, IFSC" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="upi_id">UPI ID</Label>
                  <Input id="upi_id" name="upi_id" value={form.upi_id} onChange={handleChange} placeholder="yourname@upi" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gst_number">GST Number (Optional)</Label>
              <Input id="gst_number" name="gst_number" value={form.gst_number} onChange={handleChange} placeholder="22AAAAA0000A1Z5" />
            </div>

            <Button type="submit" className="w-full">
              <CheckCircle className="h-4 w-4 mr-2" /> Submit for Verification
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
