import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Star, Search, Heart } from "lucide-react";

const books = [
  { id: 1, title: "The Dragon's Code", author: "Aiko Tanaka", category: "Adventure", rating: 4.8, cover: "🐉", pages: 42, color: "bg-rose-100" },
  { id: 2, title: "Space Explorers", author: "Raj Kumar", category: "Sci-Fi", rating: 4.5, cover: "🚀", pages: 38, color: "bg-blue-100" },
  { id: 3, title: "The Magic Garden", author: "Priya Shah", category: "Fantasy", rating: 4.9, cover: "🌸", pages: 35, color: "bg-green-100" },
  { id: 4, title: "Robot Friends", author: "Ken Miyazaki", category: "Sci-Fi", rating: 4.6, cover: "🤖", pages: 45, color: "bg-purple-100" },
  { id: 5, title: "Ocean Adventures", author: "Maya Devi", category: "Adventure", rating: 4.7, cover: "🌊", pages: 40, color: "bg-cyan-100" },
  { id: 6, title: "The Star Painter", author: "Yuki Sato", category: "Fantasy", rating: 4.4, cover: "⭐", pages: 32, color: "bg-amber-100" },
];

const categories = ["All", "Adventure", "Sci-Fi", "Fantasy"];

export default function KidsLibrary() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState<number[]>([]);

  const filtered = books.filter(b => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || b.category === category;
    return matchSearch && matchCat;
  });

  const toggleFav = (id: number) => setFavorites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">📚 Book Library</h1>
        <p className="text-sm text-muted-foreground">Discover amazing stories and adventures!</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search books..."
            className="w-full rounded-2xl border border-input bg-card pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="flex gap-2">
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${category === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
        {filtered.map((book, i) => (
          <motion.div key={book.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
            className="group rounded-2xl border border-border bg-card shadow-card hover:shadow-elevated transition-all overflow-hidden cursor-pointer">
            <div className={`${book.color} flex items-center justify-center h-40 text-6xl relative`}>
              {book.cover}
              <button onClick={(e) => { e.stopPropagation(); toggleFav(book.id); }}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-card/80 backdrop-blur-sm">
                <Heart className={`h-4 w-4 ${favorites.includes(book.id) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-foreground text-sm">{book.title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{book.author}</p>
              <div className="mt-2 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-medium text-foreground">{book.rating}</span>
                </div>
                <span className="text-xs text-muted-foreground">{book.pages} pages</span>
              </div>
              <button className="mt-3 w-full rounded-xl bg-primary py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5" />Read Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
