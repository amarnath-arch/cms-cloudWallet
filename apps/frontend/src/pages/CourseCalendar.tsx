import { useParams, Navigate, Link } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import { COURSES } from "../lib/data";
import { useApp } from "../context/AppContext";
import { Calendar, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function CourseCalendar() {
  const { id } = useParams();
  const course = COURSES.find((c) => c.id === id);
  const { notionCalendarIds, setNotionCalendar } = useApp();
  const notionId = course ? notionCalendarIds[course.id] : "";
  const [input, setInput] = useState(notionId || "");

  if (!course) return <Navigate to="/dashboard" replace />;

  const extraNav = [
    {
      to: `/course/${course.id}/calendar`,
      label: "Calendar",
      icon: <Calendar className="h-4 w-4" />,
    },
  ];

  const save = () => {
    setNotionCalendar(course.id, input.trim());
  };

  // Notion embed URL pattern
  const embedUrl = notionId
    ? `https://www.notion.so/${notionId.replace(/-/g, "")}`
    : null;

  return (
    <AppLayout extraNav={extraNav}>
      <div className="p-6 md:p-10 max-w-5xl mx-auto">
        <Link
          to={`/course/${course.id}`}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Back to {course.title}
        </Link>

        <div className="mt-4 flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-gradient-hero flex items-center justify-center text-primary-foreground">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Calendar</h1>
            <p className="text-muted-foreground text-sm">For {course.title}</p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="text-sm font-semibold">Import a Notion calendar</div>
          <p className="mt-1 text-sm text-muted-foreground">
            Paste your shared Notion calendar page ID (from the share URL after
            the last slash).
          </p>
          <div className="mt-4 flex flex-col sm:flex-row gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. 5f3a2b1c4d5e6f7a8b9c0d1e2f3a4b5c"
              className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
            />
            <button
              onClick={save}
              className="rounded-xl bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:bg-primary/90"
            >
              Save & import
            </button>
          </div>
        </div>

        {notionId && embedUrl ? (
          <div className="mt-6 rounded-2xl border border-border bg-card overflow-hidden shadow-soft">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="text-sm font-medium">Notion calendar</div>
              <a
                href={embedUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs inline-flex items-center gap-1 text-primary hover:underline"
              >
                Open in Notion <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <iframe
              src={embedUrl}
              className="w-full h-[600px] bg-background"
              title="Notion calendar"
            />
            <div className="p-3 text-xs text-muted-foreground border-t border-border">
              Note: Notion only renders embedded pages if your page is set to
              "Share to web".
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-border p-12 text-center bg-card">
            <div className="text-5xl">🗓️</div>
            <h3 className="mt-4 font-semibold text-lg">
              No calendar imported yet
            </h3>
            <p className="mt-1 text-muted-foreground text-sm">
              Paste a Notion page ID above to embed your course schedule.
            </p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
