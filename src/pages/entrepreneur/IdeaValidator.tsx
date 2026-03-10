import { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Target, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

export default function IdeaValidator() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState<null | { score: number; demand: string; competition: string; monetization: string; verdict: string }>(null);

  const validate = () => {
    // Mock AI analysis
    setResult({
      score: 78,
      demand: "High demand in the Indian market with growing digital adoption among SMBs.",
      competition: "Moderate — 3-5 direct competitors exist but none dominate the segment.",
      monetization: "Strong SaaS potential with freemium model. Estimated TAM: ₹500Cr.",
      verdict: "Promising idea with clear market opportunity. Focus on local language support to differentiate.",
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">AI Startup Idea Validator</h1>
        <p className="text-sm text-muted-foreground">Analyze your startup idea for market fit, competition, and monetization potential.</p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <label className="text-sm font-medium text-foreground">Describe your startup idea</label>
        <textarea
          value={idea}
          onChange={e => setIdea(e.target.value)}
          placeholder="e.g., A platform that connects local tutors with students for in-person sessions..."
          rows={4}
          className="mt-2 w-full rounded-lg border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
        />
        <button
          onClick={validate}
          disabled={!idea.trim()}
          className="mt-4 flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-40"
        >
          <Lightbulb className="h-4 w-4" />
          Analyze Idea
        </button>
      </div>

      {result && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <span className="text-2xl font-display font-bold text-primary">{result.score}</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Viability Score</p>
                <p className="text-lg font-display font-semibold text-foreground">
                  {result.score >= 70 ? "Strong Potential" : result.score >= 50 ? "Moderate Potential" : "Needs Work"}
                </p>
              </div>
            </div>
          </div>

          {[
            { icon: Target, title: "Market Demand", text: result.demand },
            { icon: AlertTriangle, title: "Competition", text: result.competition },
            { icon: TrendingUp, title: "Monetization", text: result.monetization },
            { icon: CheckCircle, title: "Verdict", text: result.verdict },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="flex items-center gap-2 mb-2">
                <item.icon className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-display font-semibold text-foreground">{item.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
