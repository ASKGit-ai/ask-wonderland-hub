import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Rocket, Target, Trophy, Sparkles } from "lucide-react";

const careers = ["Scientist", "Artist", "Engineer", "Doctor", "Game Designer", "Space Explorer", "Chef", "Teacher", "Musician", "Entrepreneur"];

export default function FutureVision() {
  const [selectedCareer, setSelectedCareer] = useState("");
  const [result, setResult] = useState<null | { description: string; message: string; roadmap: string[] }>(null);

  const visualize = () => {
    setResult({
      description: `As a future ${selectedCareer}, you'll be one of the most innovative minds in the field! You'll use creativity, problem-solving, and determination to make the world a better place.`,
      message: `"Every expert was once a beginner. Your dream of becoming a ${selectedCareer} starts with one small step today!" 🌟`,
      roadmap: [
        `Read books about ${selectedCareer.toLowerCase()}s and their work`,
        "Practice creative thinking every day",
        "Join a club or group related to your interest",
        "Work on small projects to build skills",
        "Never stop asking questions and exploring",
        "Share your ideas with others and get feedback",
      ],
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">⭐ Future Self Visualizer</h1>
        <p className="text-sm text-muted-foreground">Imagine your amazing future!</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <label className="text-sm font-semibold text-foreground">What do you dream of becoming?</label>
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-2">
          {careers.map(c => (
            <button key={c} onClick={() => setSelectedCareer(c)}
              className={`rounded-xl border px-3 py-2 text-sm font-medium transition-colors ${selectedCareer === c ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
              {c}
            </button>
          ))}
        </div>
        <button onClick={visualize} disabled={!selectedCareer}
          className="mt-4 flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-40">
          <Sparkles className="h-4 w-4" />See My Future!
        </button>
      </div>

      {result && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center gap-2 mb-3"><Rocket className="h-5 w-5 text-primary" /><h3 className="font-bold text-foreground">Your Future Self</h3></div>
            <p className="text-sm text-foreground leading-relaxed">{result.description}</p>
          </div>
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
            <div className="flex items-center gap-2 mb-2"><Trophy className="h-5 w-5 text-primary" /><h3 className="font-bold text-foreground">Motivation</h3></div>
            <p className="text-sm text-foreground italic">{result.message}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center gap-2 mb-3"><Target className="h-5 w-5 text-primary" /><h3 className="font-bold text-foreground">Your Roadmap</h3></div>
            <ol className="space-y-2">
              {result.roadmap.map((step, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 text-sm text-foreground">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
                  {step}
                </motion.li>
              ))}
            </ol>
          </div>
        </motion.div>
      )}
    </div>
  );
}
