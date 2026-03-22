import { motion } from "framer-motion";
import { ArrowRight, Zap, BarChart3, Receipt, CalendarCheck, Users, Shield, Star, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const features = [
  { icon: Receipt, title: "GST Invoicing", desc: "Professional invoices with QR payments, PDF export & GST compliance" },
  { icon: CalendarCheck, title: "Appointments", desc: "Booking system with calendar view, status tracking & reminders" },
  { icon: Users, title: "CRM", desc: "Manage customers, track interactions & grow relationships" },
  { icon: BarChart3, title: "Analytics", desc: "Revenue charts, customer insights & business intelligence" },
  { icon: Zap, title: "AI Tools", desc: "Idea validator, marketing generator & AI co-founder" },
  { icon: Shield, title: "Seller Hub", desc: "Multi-vendor marketplace with inventory & order management" },
];

const plans = [
  { name: "Starter", price: "₹499", period: "/mo", features: ["Basic Billing & Invoicing", "Up to 50 Customers", "Email Reminders", "Basic Dashboard"], popular: false },
  { name: "Pro", price: "₹2,999", period: "/mo", features: ["Full Billing + QR Payments", "Unlimited Customers", "AI Marketing Tools", "Advanced Analytics", "WhatsApp Integration"], popular: true },
  { name: "Premium", price: "₹5,999", period: "/mo", features: ["Everything in Pro", "AI Calling System", "Custom Branding", "Priority Support", "API Access", "Multi-user Access"], popular: false },
];

const testimonials = [
  { name: "Priya Sharma", role: "Salon Owner, Mumbai", text: "ASK Business OS transformed how I manage appointments and billing. My revenue grew 40% in 3 months!", avatar: "PS" },
  { name: "Rahul Verma", role: "Freelance Consultant", text: "The GST invoicing and QR payments are game-changers. Clients pay faster and I look more professional.", avatar: "RV" },
  { name: "Anita Patel", role: "Gym Owner, Pune", text: "From CRM to analytics, everything I need in one place. No more juggling 5 different tools.", avatar: "AP" },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">A</div>
            <span className="font-display font-bold text-foreground">ASK Business OS</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">Reviews</a>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>Log in</Button>
            <Button size="sm" onClick={() => navigate("/signup")}>Start Free</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-6">
              🚀 All-in-One Business Platform for India
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground leading-tight mb-6">
              Run Your Business<br />
              <span className="text-primary">Like a Pro</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              GST invoicing, appointment booking, CRM, AI marketing tools & seller marketplace — everything you need to grow your business, in one dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" onClick={() => navigate("/signup")} className="text-base px-8">
                Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/home")} className="text-base px-8">
                Explore as Guest
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">No credit card required · 7-day free trial</p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-display font-bold text-foreground mb-3">Everything You Need</h2>
            <p className="text-muted-foreground">Built for Indian businesses — salons, clinics, gyms, freelancers, agencies & more</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-shadow">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-base font-display font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-display font-bold text-foreground mb-3">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground">Start free, upgrade when you grow</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`rounded-xl border p-6 relative ${plan.popular ? "border-primary bg-card shadow-lg ring-2 ring-primary/20" : "border-border bg-card shadow-[var(--shadow-card)]"}`}>
                {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">Most Popular</span>}
                <h3 className="text-lg font-display font-bold text-foreground">{plan.name}</h3>
                <div className="mt-3 mb-5">
                  <span className="text-3xl font-display font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <Button className="w-full" variant={plan.popular ? "default" : "outline"} onClick={() => navigate("/signup")}>
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-muted/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-display font-bold text-foreground mb-3">Loved by Businesses</h2>
            <div className="flex items-center justify-center gap-1 mb-2">{[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />)}</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                <p className="text-sm text-muted-foreground mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold text-foreground mb-4">Ready to Grow Your Business?</h2>
          <p className="text-muted-foreground mb-8">Join thousands of Indian businesses using ASK Business OS</p>
          <Button size="lg" onClick={() => navigate("/signup")} className="text-base px-10">
            Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs">A</div>
            <span className="font-display font-semibold text-foreground">ASK Business OS</span>
          </div>
          <p>© 2026 ASK Multinational Company. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
