import { useNavigate } from "react-router-dom";
import { useWorld, World } from "@/contexts/WorldContext";
import { Briefcase, Rocket, Sparkles, BookOpen, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

const worldCards = [
  {
    id: "business" as World,
    title: "Business Tools",
    desc: "Manage appointments, customers, billing, and analytics for your local business.",
    icon: Briefcase,
    path: "/business",
    stats: "CRM · Booking · Billing",
  },
  {
    id: "entrepreneur" as World,
    title: "Entrepreneur OS",
    desc: "AI-powered tools to validate ideas, generate marketing, and build your startup.",
    icon: Rocket,
    path: "/entrepreneur",
    stats: "AI Tools · Research · Landing Pages",
  },
  {
    id: "kids" as World,
    title: "Anime Wonderlands",
    desc: "A magical space for kids to read, create stories, and imagine their future.",
    icon: Sparkles,
    path: "/kids",
    stats: "Books · Stories · Dreams",
  },
];

const quickStats = [
  { label: "Active Users", value: "2,847", icon: Users, change: "+12%" },
  { label: "Revenue", value: "₹4,52,300", icon: TrendingUp, change: "+8.3%" },
  { label: "Books Published", value: "156", icon: BookOpen, change: "+5" },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { setWorld } = useWorld();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground">
          Welcome back
        </h1>
        <p className="mt-1 text-muted-foreground">
          Choose your workspace to get started.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {quickStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-lg border border-border bg-card p-5 shadow-card"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="mt-2 text-2xl font-display font-bold text-foreground">{stat.value}</p>
            <span className="text-xs text-primary font-medium">{stat.change}</span>
          </motion.div>
        ))}
      </div>

      {/* World Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {worldCards.map((card, i) => (
          <motion.button
            key={card.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            onClick={() => { setWorld(card.id); navigate(card.path); }}
            className="group text-left rounded-xl border border-border bg-card p-6 shadow-card hover:shadow-elevated hover:border-primary/30 transition-all"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <card.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-display font-semibold text-foreground">
              {card.title}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
              {card.desc}
            </p>
            <p className="mt-3 text-xs font-medium text-primary">
              {card.stats}
            </p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
