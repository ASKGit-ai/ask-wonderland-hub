import { useState } from "react";
import { motion } from "framer-motion";
import { Megaphone, Instagram, Linkedin, FileText, Copy, Check } from "lucide-react";

const types = [
  { id: "instagram", label: "Instagram Post", icon: Instagram },
  { id: "linkedin", label: "LinkedIn Post", icon: Linkedin },
  { id: "ad", label: "Ad Copy", icon: Megaphone },
  { id: "blog", label: "SEO Blog Ideas", icon: FileText },
];

const mockResults: Record<string, string[]> = {
  instagram: [
    "🚀 Your business deserves better tools. Introducing ASK Business Manager — the all-in-one platform that handles appointments, CRM, and billing so you can focus on growth. #SmallBusiness #SaaS #Entrepreneur",
    "Still managing appointments via WhatsApp? 😅 There's a better way. Try our smart booking system with automatic reminders. Link in bio! 📅 #BusinessTools #India",
  ],
  linkedin: [
    "I built a platform that helps local businesses in India digitize their operations — from appointment booking to customer management.\n\nHere's what I learned:\n1. SMBs don't need complex ERPs\n2. Mobile-first matters more than features\n3. Pricing in INR changes everything\n\nWhat's your experience working with local businesses?",
  ],
  ad: [
    "Tired of missed appointments and scattered customer data? ASK Business Manager brings everything together. Start free — upgrade when you're ready. Join 2,800+ business owners today.",
  ],
  blog: [
    "• 10 Ways Local Businesses Can Automate Customer Follow-ups in 2025",
    "• The Complete Guide to Digital CRM for Indian Service Businesses",
    "• How to Set Up Online Appointment Booking for Your Salon or Clinic",
  ],
};

export default function MarketingGenerator() {
  const [selected, setSelected] = useState("instagram");
  const [topic, setTopic] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [copied, setCopied] = useState<number | null>(null);

  const generate = () => setResults(mockResults[selected] || []);

  const copy = (text: string, i: number) => {
    navigator.clipboard.writeText(text);
    setCopied(i);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">AI Marketing Generator</h1>
        <p className="text-sm text-muted-foreground">Generate marketing content for your business in seconds.</p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {types.map(t => (
            <button key={t.id} onClick={() => setSelected(t.id)}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors ${selected === t.id ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
              <t.icon className="h-4 w-4" />{t.label}
            </button>
          ))}
        </div>
        <input value={topic} onChange={e => setTopic(e.target.value)} placeholder="Topic or product (optional)..."
          className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        <button onClick={generate} className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
          <Megaphone className="h-4 w-4" />Generate Content
        </button>
      </div>

      {results.length > 0 && (
        <div className="space-y-3">
          {results.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-5 shadow-card">
              <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">{r}</p>
              <button onClick={() => copy(r, i)} className="mt-3 flex items-center gap-1.5 text-xs text-primary hover:underline">
                {copied === i ? <><Check className="h-3 w-3" />Copied</> : <><Copy className="h-3 w-3" />Copy</>}
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
