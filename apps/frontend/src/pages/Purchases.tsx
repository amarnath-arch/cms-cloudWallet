import AppLayout from "../components/AppLayout";
import CourseCard from "../components/CouseCard";
import { COURSES } from "../lib/data";
import { useApp } from "../context/AppContext";
import { Link } from "react-router-dom";

export default function Purchases() {
  const { purchasedIds } = useApp();
  const owned = COURSES.filter((c) => purchasedIds.includes(c.id));

  return (
    <AppLayout>
      <div className="p-6 md:p-10 max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          My Purchases
        </h1>
        <p className="text-muted-foreground mt-1">All the courses you own.</p>

        {owned.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center bg-card">
            <div className="text-5xl">🛒</div>
            <h3 className="mt-4 font-semibold text-lg">No purchases yet</h3>
            <p className="mt-1 text-muted-foreground text-sm">
              Browse the catalog and grab your first course.
            </p>
            <Link
              to="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium"
            >
              Browse courses
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {owned.map((course) => (
              <CourseCard key={course.id} course={course} owned />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
