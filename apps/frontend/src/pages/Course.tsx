import { useParams, Navigate, Link } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import { COURSES } from "../lib/data";
import { useApp } from "../context/AppContext";
import {
  Calendar,
  Clock,
  BarChart3,
  Coins,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";
import { useState } from "react";

export default function Course() {
  const { id } = useParams();
  const course = COURSES.find((c) => c.id === id);
  const { purchasedIds, balance, buyCourse } = useApp();
  const [msg, setMsg] = useState<string | null>(null);

  if (!course) return <Navigate to="/dashboard" replace />;
  const owned = purchasedIds.includes(course.id);

  const onBuy = () => {
    const r = buyCourse(course.id);
    setMsg(r.ok ? "Enrolled! 🎉" : r.error || "Something went wrong");
  };

  const extraNav = [
    {
      to: `/course/${course.id}/calendar`,
      label: "Calendar",
      icon: <Calendar className="h-4 w-4" />,
    },
  ];

  return (
    <AppLayout extraNav={extraNav}>
      <div className="p-6 md:p-10 max-w-5xl mx-auto">
        <Link
          to="/dashboard"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Back to courses
        </Link>

        <div className="mt-4 rounded-3xl overflow-hidden border border-border bg-card shadow-soft">
          <div className="aspect-[21/8] bg-gradient-card flex items-center justify-center text-8xl">
            {course.cover}
          </div>
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground font-medium">
                {course.category}
              </span>
              {owned && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-success/10 text-success font-medium">
                  Owned
                </span>
              )}
            </div>
            <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">
              {course.title}
            </h1>
            <p className="mt-2 text-muted-foreground">{course.description}</p>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {course.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BarChart3 className="h-4 w-4" /> {course.level}
              </span>
              <span className="inline-flex items-center gap-1.5">
                👩‍🏫 {course.instructor}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="text-3xl font-extrabold inline-flex items-center gap-2">
                <Coins className="h-6 w-6 text-primary" /> {course.price}{" "}
                <span className="text-sm font-semibold text-muted-foreground">
                  CWT
                </span>
              </div>
              {owned ? (
                <button className="inline-flex items-center gap-2 rounded-full bg-success text-success-foreground px-5 py-2.5 font-medium">
                  <PlayCircle className="h-4 w-4" /> Continue learning
                </button>
              ) : (
                <button
                  onClick={onBuy}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-hero text-primary-foreground px-5 py-2.5 font-semibold shadow-elevated hover:scale-[1.01] transition-transform"
                >
                  Enroll for {course.price} CWT
                </button>
              )}
              <span className="text-xs text-muted-foreground">
                Wallet: {balance} CWT
              </span>
            </div>
            {msg && <div className="mt-3 text-sm text-primary">{msg}</div>}
          </div>
        </div>

        <h2 className="mt-10 text-2xl font-bold tracking-tight">Curriculum</h2>
        <div className="mt-4 space-y-3">
          {course.curriculum.map((mod, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-border bg-card p-5 shadow-soft"
            >
              <div className="font-semibold">{mod.title}</div>
              <ul className="mt-3 space-y-2">
                {mod.lessons.map((l) => (
                  <li
                    key={l}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary/60" /> {l}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
