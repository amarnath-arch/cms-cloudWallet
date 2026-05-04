import { Link } from "react-router-dom";
import {
  ArrowRight,
  Wallet,
  BookOpen,
  Sparkles,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Landing() {
  const { user } = useApp();

  return (
    <div className="min-h-screen bg-gradient-soft">
      {/* Nav */}
      <header className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-hero flex items-center justify-center text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="font-bold tracking-tight">CloudWallet</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground">
            Features
          </a>
          <a href="#how" className="hover:text-foreground">
            How it works
          </a>
          <a href="#courses" className="hover:text-foreground">
            Courses
          </a>
        </nav>
        <Link
          to={user ? "/dashboard" : "/auth"}
          className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          {user ? "Open dashboard" : "Sign in"}{" "}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-medium">
          <Sparkles className="h-3.5 w-3.5" /> Built-in web3 wallet for learners
        </span>
        <h1 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">
          Learn anything.
          <br />
          <span className="bg-gradient-hero bg-clip-text text-transparent">
            Pay with your wallet.
          </span>
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-muted-foreground text-lg">
          A modern campus for college students. Browse courses, buy them with
          CWT — your built-in managed wallet — and learn at your own pace.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            to={user ? "/dashboard" : "/auth"}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-hero text-primary-foreground px-6 py-3 font-semibold shadow-elevated hover:scale-[1.02] transition-transform"
          >
            Get started — 500 CWT free <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-6 py-3 font-semibold text-foreground hover:bg-secondary"
          >
            See how it works
          </a>
        </div>

        {/* Hero card preview */}
        <div className="mt-16 mx-auto max-w-4xl rounded-3xl border border-border bg-card shadow-elevated overflow-hidden">
          <div className="grid md:grid-cols-3">
            <div className="p-6 bg-gradient-card md:col-span-1">
              <div className="text-xs uppercase tracking-widest text-primary/80 font-semibold">
                Your wallet
              </div>
              <div className="mt-3 text-4xl font-extrabold text-primary">
                500 <span className="text-base font-bold">CWT</span>
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                Welcome bonus
              </div>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-primary">
                <Wallet className="h-3.5 w-3.5" /> Managed by CloudWallet
              </div>
            </div>
            <div className="p-6 md:col-span-2 text-left">
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                Featured course
              </div>
              <div className="mt-2 text-2xl font-bold">
                Intro to Web3 & Blockchain 🌐
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                6 weeks · Beginner · Learn wallets, smart contracts, DeFi &
                NFTs.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <span className="text-2xl font-extrabold text-foreground">
                  120{" "}
                  <span className="text-sm font-semibold text-muted-foreground">
                    CWT
                  </span>
                </span>
                <button className="ml-auto rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium">
                  Enroll
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-center">
          Everything a learner needs
        </h2>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <BookOpen className="h-5 w-5" />,
              title: "Curated courses",
              desc: "Hand-picked curricula across web3, AI, design and more.",
            },
            {
              icon: <Wallet className="h-5 w-5" />,
              title: "Managed wallet",
              desc: "We handle the keys. You focus on learning. Pay courses in CWT.",
            },
            {
              icon: <ShieldCheck className="h-5 w-5" />,
              title: "Safe by default",
              desc: "Custodial wallet with clear transactions and instant refunds.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <div className="h-10 w-10 rounded-xl bg-accent text-accent-foreground flex items-center justify-center">
                {f.icon}
              </div>
              <h3 className="mt-4 font-semibold text-lg">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How */}
      <section id="how" className="max-w-6xl mx-auto px-6 py-20">
        <div className="rounded-3xl bg-gradient-hero text-primary-foreground p-10 md:p-14 text-center shadow-elevated">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Three steps to your first course
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6 text-left">
            {[
              {
                n: "01",
                t: "Sign up",
                d: "Create your CloudWallet account in seconds.",
              },
              {
                n: "02",
                t: "Get 500 CWT",
                d: "Welcome bonus dropped straight into your wallet.",
              },
              {
                n: "03",
                t: "Enroll & learn",
                d: "Buy any course in one click and dive in.",
              },
            ].map((s) => (
              <div
                key={s.n}
                className="rounded-2xl bg-white/10 backdrop-blur p-6"
              >
                <div className="text-xs font-bold opacity-70">{s.n}</div>
                <div className="mt-2 text-xl font-bold">{s.t}</div>
                <div className="mt-1 text-sm opacity-90">{s.d}</div>
              </div>
            ))}
          </div>
          <Link
            to={user ? "/dashboard" : "/auth"}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-white text-primary px-6 py-3 font-semibold hover:scale-[1.02] transition-transform"
          >
            Start learning now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-6 py-10 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} CloudWallet. Built for curious students.
      </footer>
    </div>
  );
}
