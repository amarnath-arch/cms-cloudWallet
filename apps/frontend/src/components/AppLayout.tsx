import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import WalletWidget from "./WalletWidget";
import { useApp } from "../context/AppContext";

type Item = { to: string; label: string; icon: ReactNode; end?: boolean };

export default function AppLayout({
  children,
  extraNav = [],
}: {
  children: ReactNode;
  extraNav?: Item[];
}) {
  const { user } = useApp();
  if (!user) return <Navigate to="/auth" replace />;

  return (
    <div className="min-h-screen flex bg-gradient-soft">
      <Sidebar extra={extraNav} />
      <main className="flex-1 min-w-0">{children}</main>
      <WalletWidget />
    </div>
  );
}
