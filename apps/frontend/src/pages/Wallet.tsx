import AppLayout from "../components/AppLayout";
import { useApp } from "../context/AppContext";
import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Gift,
  Plus,
  Copy,
  Wallet as WalletIcon,
} from "lucide-react";

export default function Wallet() {
  const { balance, transactions, deposit, user } = useApp();
  const [amount, setAmount] = useState("100");
  const address = `0x${(user?.id || "").replace(/-/g, "").slice(0, 38).padEnd(38, "0")}`;

  const onTopUp = () => {
    const n = Number(amount);
    if (!isNaN(n) && n > 0) deposit(n);
  };

  return (
    <AppLayout>
      <div className="p-6 md:p-10 max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          Wallet
        </h1>
        <p className="text-muted-foreground mt-1">
          Your managed CloudWallet account.
        </p>

        <div className="mt-8 grid lg:grid-cols-3 gap-5">
          {/* Balance card */}
          <div className="lg:col-span-2 rounded-3xl bg-gradient-hero p-8 text-primary-foreground shadow-elevated relative overflow-hidden">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
            <div className="absolute -right-20 top-20 h-56 w-56 rounded-full bg-white/5" />
            <div className="relative">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-80">
                <WalletIcon className="h-4 w-4" /> Total balance
              </div>
              <div className="mt-3 text-5xl md:text-6xl font-extrabold">
                {balance.toLocaleString()}{" "}
                <span className="text-2xl font-bold opacity-90">CWT</span>
              </div>
              <div className="mt-2 text-sm opacity-80">
                ≈ ${(balance * 0.1).toFixed(2)} USD
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs">
                <span className="rounded-full bg-white/15 px-3 py-1 font-mono">
                  {address.slice(0, 10)}…{address.slice(-6)}
                </span>
                <button
                  onClick={() => navigator.clipboard?.writeText(address)}
                  className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 hover:bg-white/25"
                >
                  <Copy className="h-3 w-3" /> Copy
                </button>
              </div>
            </div>
          </div>

          {/* Top up */}
          <div className="rounded-3xl bg-card border border-border p-6 shadow-soft">
            <div className="font-semibold">Top up</div>
            <p className="mt-1 text-sm text-muted-foreground">
              Add CWT to your managed wallet.
            </p>
            <div className="mt-5 flex gap-2">
              <input
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                type="number"
                min="1"
                className="flex-1 rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
              <button
                onClick={onTopUp}
                className="inline-flex items-center gap-1 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 text-sm font-semibold"
              >
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {[50, 100, 250, 500].map((n) => (
                <button
                  key={n}
                  onClick={() => setAmount(String(n))}
                  className="text-xs px-3 py-1 rounded-full bg-secondary text-foreground hover:bg-accent"
                >
                  +{n}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="mt-10">
          <h2 className="text-xl font-bold tracking-tight">
            Recent transactions
          </h2>
          <div className="mt-4 rounded-2xl border border-border bg-card divide-y divide-border shadow-soft overflow-hidden">
            {transactions.length === 0 && (
              <div className="p-8 text-center text-sm text-muted-foreground">
                No transactions yet.
              </div>
            )}
            {transactions.map((t) => {
              const isPositive = t.amount > 0;
              const Icon =
                t.type === "purchase"
                  ? ArrowUpRight
                  : t.type === "reward"
                    ? Gift
                    : ArrowDownLeft;
              return (
                <div key={t.id} className="flex items-center gap-4 p-4">
                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                      isPositive
                        ? "bg-success/10 text-success"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{t.description}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(t.date).toLocaleString()} · {t.type}
                    </div>
                  </div>
                  <div
                    className={`font-bold ${isPositive ? "text-success" : "text-destructive"}`}
                  >
                    {isPositive ? "+" : ""}
                    {t.amount} CWT
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
