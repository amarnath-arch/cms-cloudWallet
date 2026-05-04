import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Transaction, User } from "../lib/types";
import { BACKEND_URL, COURSES } from "../lib/data";
import axios from "axios";

type AppState = {
  user: User | null;
  balance: number;
  purchasedIds: string[];
  transactions: Transaction[];
  notionCalendarIds: Record<string, string>; // courseId -> notion id
  signIn: (email: string, password: string) => void;
  signUp: (
    mobile: string,
    email: string,
    password: string,
    name: string,
  ) => void;
  signOut: () => void;
  buyCourse: (courseId: string) => { ok: boolean; error?: string };
  deposit: (amount: number) => void;
  setNotionCalendar: (courseId: string, notionId: string) => void;
};

const AppContext = createContext<AppState | null>(null);

const STORAGE_KEY = "cloudwallet_state_v1";

type Persisted = {
  user: User | null;
  balance: number;
  purchasedIds: string[];
  transactions: Transaction[];
  notionCalendarIds: Record<string, string>;
};

const initial: Persisted = {
  user: null,
  balance: 0,
  purchasedIds: [],
  transactions: [],
  notionCalendarIds: {},
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Persisted>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...initial, ...JSON.parse(raw) };
    } catch {}
    return initial;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const signUp: AppState["signUp"] = async (mobile, email, password, name) => {
    try {
      const res = await axios.post(`${BACKEND_URL}/api/v1/user/sign-up`, {
        email: email,
        mobile: mobile,
        password: password,
        username: name,
      });

      const id = res.data.id;
      const token = res.data.token;

      if (!id || !token) {
        throw new Error("id and token are not in the response");
      }

      // TODO: get the balances and the transactions

      setState((s) => ({
        ...s,
        user: { id, email, mobile, name },
        balance: s.balance,
        transactions: s.transactions,
      }));
    } catch (err) {
      console.error(err);
      return;
    }

    // I have to get the transaction through the table as well :TODO
  };

  const signIn: AppState["signIn"] = async (email, password) => {
    try {
      const res = await axios.post(`${BACKEND_URL}/api/v1/user/sign-in`, {
        email: email,
        password: password,
      });

      console.log(res);

      const id = res.data.id;
      const token = res.data.token;
      const name = res.data.username;
      const mobile = res.data.mobile;

      if (!id || !token) {
        throw new Error("id and token are not in the response");
      }

      // TODO: get the balances and the transactions

      console.log("setting the state");

      setState((s) => ({
        ...s,
        user: { id, email, mobile, name },
        balance: s.balance,
        transactions: s.transactions,
      }));
    } catch (err) {
      console.error(err);
      return;
    }

    // I have to get the transaction through the table as well :TODO
  };

  const signOut = () => setState(initial);

  const buyCourse: AppState["buyCourse"] = (courseId) => {
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) return { ok: false, error: "Course not found" };
    if (state.purchasedIds.includes(courseId))
      return { ok: false, error: "Already owned" };
    if (state.balance < course.price)
      return { ok: false, error: "Insufficient balance" };
    setState((s) => ({
      ...s,
      balance: s.balance - course.price,
      purchasedIds: [...s.purchasedIds, courseId],
      transactions: [
        {
          id: crypto.randomUUID(),
          type: "purchase",
          amount: -course.price,
          description: `Purchased: ${course.title}`,
          date: new Date().toISOString(),
        },
        ...s.transactions,
      ],
    }));
    return { ok: true };
  };

  const deposit: AppState["deposit"] = (amount) => {
    if (amount <= 0) return;
    setState((s) => ({
      ...s,
      balance: s.balance + amount,
      transactions: [
        {
          id: crypto.randomUUID(),
          type: "deposit",
          amount,
          description: "Top up",
          date: new Date().toISOString(),
        },
        ...s.transactions,
      ],
    }));
  };

  const setNotionCalendar: AppState["setNotionCalendar"] = (
    courseId,
    notionId,
  ) => {
    setState((s) => ({
      ...s,
      notionCalendarIds: { ...s.notionCalendarIds, [courseId]: notionId },
    }));
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        signUp,
        signIn,
        signOut,
        buyCourse,
        deposit,
        setNotionCalendar,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
