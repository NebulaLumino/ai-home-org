"use client";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const buildPrompt = () => {
    const { homeType = "General", problemAreas = "General areas", declutterGoal = "Full home reset", householdSize = "Solo", timeAvailable = "3-5 hours", motivation = "Need structure" } = formData;
    return `You are a professional home organizer and minimalism coach. Create a comprehensive home organization and decluttering plan.

Home Details:
- Type: ${homeType}
- Problem Areas: ${problemAreas}
- Goal: ${declutterGoal}
- Household: ${householdSize}
- Time Available: ${timeAvailable} per week
- Motivation Style: ${motivation}

Provide a detailed plan as markdown with:

## 🏠 Room-by-Room Decluttering Plan
(Break down each problem area with specific tasks, estimated time per task, and priority order)

## 📅 Weekly / Monthly Schedule
(A phased schedule table showing what to tackle when)

## 🗄️ Storage & Organization Systems
(Specific storage solutions, labeling strategies, layout tweaks for each area)

## 🧠 Psychological Tips
(Strategies for letting go of clutter, dealing with sentimental items, staying motivated)

## ✅ Maintenance Routine
(Daily/weekly habits to keep the home organized long-term)

Be specific, practical, and motivating. Include time estimates for each task.`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: buildPrompt() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result || data.content || JSON.stringify(data, null, 2));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-12 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <header className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-sky-900/40 border border-sky-700/40 mb-4">
            <svg className="w-8 h-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">AI Home Organization & Decluttering Scheduler</h1>
          <p className="text-gray-400 text-sm">Personalized room-by-room decluttering plans & task schedules</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Home Type</label>
              <select required className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" onChange={(e) => handleChange("homeType", e.target.value)}>
                <option value="">Select...</option>
                <option>Studio Apartment</option><option>1 Bedroom Apartment</option>
                <option>2 Bedroom Apartment</option><option>3+ Bedroom Apartment</option>
                <option>House (Small)</option><option>House (Medium)</option><option>House (Large)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Primary Goal</label>
              <select required className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" onChange={(e) => handleChange("declutterGoal", e.target.value)}>
                <option>Full home reset</option><option>One specific room</option>
                <option>Seasonal purge</option><option>Pre-move organization</option>
                <option>Minimalism transition</option><option>Post-renovation organization</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Problem Areas / Rooms</label>
            <input required type="text" placeholder="e.g. Kitchen pantry, master closet, garage, home office" className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500" onChange={(e) => handleChange("problemAreas", e.target.value)} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Household Size</label>
              <select className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" onChange={(e) => handleChange("householdSize", e.target.value)}>
                <option>Solo</option><option>Couple</option><option>Family with young children</option>
                <option>Family with teens</option><option>Multi-generational</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Time Available / Week</label>
              <select className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" onChange={(e) => handleChange("timeAvailable", e.target.value)}>
                <option>1-2 hours</option><option>3-5 hours</option>
                <option>5-10 hours</option><option>10+ hours (full project)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Motivation Style</label>
            <select className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" onChange={(e) => handleChange("motivation", e.target.value)}>
              <option>Need structure & schedules</option><option>Flexible — adjust as I go</option>
              <option>Gamified / challenge-based</option><option>Marie Kondo / joy-focused</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-sky-600 hover:bg-sky-500 w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Generating..." : "Generate Organization Plan"}
          </button>
        </form>

        {error && (
          <div className="p-4 rounded-lg bg-red-900/30 border border-red-700 text-red-300 text-sm mb-6">
            {error}
          </div>
        )}

        {result && (
          <div className="p-6 rounded-xl bg-gray-800/60 border border-gray-700 text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">
            {result}
          </div>
        )}
      </div>
    </main>
  );
}
