import React, { useState } from "react";
import { Sparkles, Trophy, Timer, Users } from "lucide-react";

const ks = {
  ink: "#111111",
  white: "#ffffff",
  hotPink: "#ff1f8f",
  blush: "#ffcce0",
  gold: "#d4af37",
};

// --- CSV export helper ---
function exportCSV(rows: any[], filename = "speaking_assessment_results.csv") {
  const csv = rows
    .map((r) => r.map((v) => `\"${String(v).replace(/\"/g, '\"\"')}\"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

export default function App() {
  const [section, setSection] = useState<"timer" | "practice" | "game" | "results">("timer");

  return (
    <div
      className="relative min-h-screen text-[color:var(--ink)]"
      style={{
        backgroundImage:
          "url('https://media.licdn.com/dms/image/v2/D4E22AQGvCnY7DDfJQQ/feedshare-shrink_800/feedshare-shrink_800/0/1693921934298?e=2147483647&v=beta&t=5g9Yql0QUuxfdffnwqfn-1oplZk0kYlm0jCdZBP1HwY')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay for readability */}
      <div aria-hidden className="absolute inset-0 bg-white/70 backdrop-blur-[1px]" />

      {/* Header */}
      <header className="relative z-10 py-6 border-b border-black/20 bg-white/80">
        <h1 className="text-3xl font-bold tracking-wide">
          Speaking Prep <span style={{ color: ks.hotPink }}>Tool</span>
        </h1>
        <p className="mt-2 text-sm text-black/60">
          Kate Spade inspired design 🎀
        </p>
      </header>

      {/* Nav */}
      <nav className="relative z-10 flex justify-center gap-4 my-6">
        <button
          onClick={() => setSection("timer")}
          className="px-4 py-2 rounded-full bg-black text-white hover:bg-pink-600 transition"
        >
          <Timer className="inline-block mr-1 h-4 w-4" /> Timer
        </button>
        <button
          onClick={() => setSection("practice")}
          className="px-4 py-2 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition"
        >
          <Sparkles className="inline-block mr-1 h-4 w-4" /> Practice
        </button>
        <button
          onClick={() => setSection("game")}
          className="px-4 py-2 rounded-full bg-yellow-500 text-white hover:bg-yellow-600 transition"
        >
          <Trophy className="inline-block mr-1 h-4 w-4" /> Jeopardy
        </button>
        <button
          onClick={() => setSection("results")}
          className="px-4 py-2 rounded-full bg-black text-white hover:bg-pink-600 transition"
        >
          <Users className="inline-block mr-1 h-4 w-4" /> Results
        </button>
      </nav>

      {/* Sections */}
      <main className="relative z-10 max-w-3xl mx-auto px-4 pb-16">
        {section === "timer" && (
          <div>
            <h2 className="text-xl font-bold mb-4">⏱️ Timer</h2>
            <p>Practice speaking with a set time limit.</p>
          </div>
        )}
        {section === "practice" && (
          <div>
            <h2 className="text-xl font-bold mb-4">✨ Practice</h2>
            <p>Warm-up speaking prompts and questions.</p>
          </div>
        )}
        {section === "game" && (
          <div>
            <h2 className="text-xl font-bold mb-4">🏆 Jeopardy Game</h2>
            <p>Engage in review through a Jeopardy-style game.</p>
          </div>
        )}
        {section === "results" && (
          <div>
            <h2 className="text-xl font-bold mb-4">👥 Results</h2>
            <button
              onClick={() =>
                exportCSV([
                  ["Name", "Score"],
                  ["Student A", 85],
                  ["Student B", 92],
                ])
              }
              className="px-4 py-2 rounded-md bg-pink-500 text-white hover:bg-pink-600 transition"
            >
              Export CSV
            </button>
          </div>
        )}
      </main>
    </div>
  );
}