import { Wallet } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function WalletWidget() {
  const { balance, user } = useApp();
  const location = useLocation();
  if (!user) return null;
  if (location.pathname === "/wallet") return null;

  return (
    <Link
      to="/wallet"
      className="fixed bottom-5 left-5 z-40 group flex items-center gap-3 rounded-2xl bg-gradient-hero px-4 py-3 text-primary-foreground shadow-elevated hover:scale-[1.02] transition-transform"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
        <Wallet className="h-5 w-5" />
      </div>
      <div className="leading-tight pr-1">
        <div className="text-[10px] uppercase tracking-widest opacity-80">
          Wallet
        </div>
        <div className="text-base font-bold">
          {balance.toLocaleString()}{" "}
          <span className="text-xs opacity-80">CWT</span>
        </div>
      </div>
    </Link>
  );
}
