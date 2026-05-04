import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Auth() {
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [mobile, setMobile] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signIn, signUp } = useApp();
  const navigate = useNavigate();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    if (mode == "signin") {
      await signIn(email, password);
    } else if (mode == "signup") {
      await signUp(mobile, email, password, name);
    }
    console.log("navigating");

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-gradient-soft">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-hero text-primary-foreground">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="font-bold">CloudWallet</span>
        </Link>
        <div>
          <h2 className="text-4xl font-extrabold leading-tight">
            Your campus, your wallet, your pace.
          </h2>
          <p className="mt-4 text-white/80 max-w-md">
            Join thousands of students learning new skills and paying for them
            with a built-in managed wallet — no extensions, no seed phrases.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-white/90">
            <li>✨ 500 CWT welcome bonus</li>
            <li>📚 Library of curated courses</li>
            <li>🗓️ Notion calendar import per course</li>
          </ul>
        </div>
        <div className="text-xs text-white/60">
          © {new Date().getFullYear()} CloudWallet
        </div>
      </div>

      <div className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="h-9 w-9 rounded-xl bg-gradient-hero flex items-center justify-center text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="font-bold">CloudWallet</span>
          </Link>

          <div className="inline-flex p-1 rounded-full bg-secondary text-sm font-medium">
            <button
              onClick={() => setMode("signup")}
              className={`px-4 py-1.5 rounded-full transition-colors ${mode === "signup" ? "bg-card text-foreground shadow-soft" : "text-muted-foreground"}`}
            >
              Sign up
            </button>
            <button
              onClick={() => setMode("signin")}
              className={`px-4 py-1.5 rounded-full transition-colors ${mode === "signin" ? "bg-card text-foreground shadow-soft" : "text-muted-foreground"}`}
            >
              Sign in
            </button>
          </div>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight">
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-2 text-muted-foreground text-sm">
            {mode === "signup"
              ? "Get a managed wallet and 500 CWT to start learning."
              : "Sign in to continue your learning journey."}
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <Field label="Email">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                placeholder="you@school.edu"
                className="input"
              />
            </Field>
            {mode === "signup" && (
              <Field label="Mobile">
                <input
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  type="text"
                  placeholder="Your Mobile No."
                  className="input"
                />
              </Field>
            )}

            {mode === "signup" && (
              <Field label="Username">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="Your Username"
                  className="input"
                />
              </Field>
            )}

            <Field label="Password">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
                placeholder="••••••••"
                className="input"
              />
            </Field>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-hero text-primary-foreground py-3 font-semibold shadow-elevated hover:scale-[1.01] transition-transform"
            >
              {mode === "signup" ? "Create account" : "Sign in"}{" "}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-xs text-muted-foreground text-center">
            By continuing you agree to our terms & wallet custody policy.
          </p>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid hsl(var(--border));
          background: hsl(var(--card));
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          outline: none;
          transition: border-color .15s, box-shadow .15s;
        }
        .input:focus {
          border-color: hsl(var(--primary));
          box-shadow: 0 0 0 3px hsl(var(--primary) / 0.15);
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
