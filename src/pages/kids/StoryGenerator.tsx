import { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Wand2, Sparkles } from "lucide-react";

export default function StoryGenerator() {
  const [prompt, setPrompt] = useState("");
  const [story, setStory] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      setStory(`Once upon a time, in a land filled with cherry blossom trees and floating islands, there lived a young explorer named ${prompt || "Kai"}.\n\nOne morning, ${prompt || "Kai"} discovered a mysterious glowing map tucked inside an old book at the village library. The map showed a path through the Whispering Forest, across the Crystal Bridge, and up to the peak of Mount Starlight.\n\n"I must find what's at the top!" ${prompt || "Kai"} exclaimed, packing a small bag with rice balls, a compass, and a lucky charm from grandmother.\n\nThe journey through the Whispering Forest was magical — the trees hummed gentle melodies, and tiny fireflies lit the way. At the Crystal Bridge, a friendly dragon named Hoshi was waiting.\n\n"I've been expecting you," Hoshi said with a warm smile. "The mountain holds a special gift for those brave enough to climb it."\n\nTogether, they climbed through clouds that tasted like cotton candy until they reached the summit. There, floating in a beam of starlight, was a beautiful crystal that showed visions of the future.\n\n${prompt || "Kai"} looked into the crystal and saw themselves grown up — a great inventor who created machines that helped people all around the world.\n\n"The future you see is the future you build," Hoshi whispered. "Now go, and make it real."\n\nAnd so, ${prompt || "Kai"} returned home with a heart full of courage and a mind buzzing with ideas, ready to turn dreams into reality. ✨`);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">✨ AI Story Generator</h1>
        <p className="text-sm text-muted-foreground">Create your own magical story!</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-card space-y-4">
        <label className="text-sm font-semibold text-foreground">What should your story be about?</label>
        <input value={prompt} onChange={e => setPrompt(e.target.value)}
          placeholder="e.g., A brave kid who discovers a secret world..."
          className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        <button onClick={generate} disabled={loading}
          className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50">
          {loading ? <><Sparkles className="h-4 w-4 animate-spin" />Creating Magic...</> : <><Wand2 className="h-4 w-4" />Generate Story</>}
        </button>
      </div>

      {story && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground">Your Story</h2>
          </div>
          <div className="text-sm text-foreground leading-relaxed whitespace-pre-line">{story}</div>
        </motion.div>
      )}
    </div>
  );
}
