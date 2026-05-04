import AppLayout from "../components/AppLayout";
import CourseCard from "../components/CouseCard";
import { COURSES } from "../lib/data";
import { useApp } from "../context/AppContext";
import { useState } from "react";
import { Search } from "lucide-react";

export default function Dashboard() {
  const { user, purchasedIds } = useApp();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");

  const categories = [
    "All",
    ...Array.from(new Set(COURSES.map((c) => c.category))),
  ];
  const filtered = COURSES.filter(
    (c) =>
      (cat === "All" || c.category === cat) &&
      (c.title.toLowerCase().includes(q.toLowerCase()) ||
        c.description.toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <AppLayout>
      <div className="p-6 md:p-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Hi {user?.name.split(" ")[0]} 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              Discover new courses and continue learning.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search courses…"
              className="w-full rounded-xl border border-border bg-card pl-9 pr-4 py-2.5 text-sm outline-none focus:border-primary focus:shadow-soft"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                cat === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              owned={purchasedIds.includes(course.id)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center text-muted-foreground">
            No courses match your search.
          </div>
        )}
      </div>
    </AppLayout>
  );
}
