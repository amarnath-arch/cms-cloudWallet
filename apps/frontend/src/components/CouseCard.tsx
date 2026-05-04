import { Link } from "react-router-dom";
import { type Course } from "../lib/types";
import { Clock, Coins, BarChart3 } from "lucide-react";

export default function CourseCard({
  course,
  owned,
}: {
  course: Course;
  owned?: boolean;
}) {
  return (
    <Link
      to={`/course/${course.id}`}
      className="group block rounded-2xl bg-card border border-border overflow-hidden shadow-soft hover:shadow-elevated transition-all hover:-translate-y-0.5"
    >
      <div className="aspect-[16/9] bg-gradient-card flex items-center justify-center text-6xl">
        {course.cover}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground font-medium">
            {course.category}
          </span>
          {owned && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-success/10 text-success font-medium">
              Owned
            </span>
          )}
        </div>
        <h3 className="font-semibold text-lg leading-snug group-hover:text-primary transition-colors">
          {course.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
          {course.description}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {course.duration}
          </span>
          <span className="inline-flex items-center gap-1">
            <BarChart3 className="h-3.5 w-3.5" /> {course.level}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-foreground">
            <Coins className="h-3.5 w-3.5 text-primary" /> {course.price} CWT
          </span>
        </div>
      </div>
    </Link>
  );
}
