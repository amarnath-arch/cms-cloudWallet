export type Course = {
  id: string;
  title: string;
  description: string;
  instructor: string;
  price: number; // in CWT (CloudWallet Tokens)
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  cover: string; // emoji or url
  curriculum: { title: string; lessons: string[] }[];
};

export type Transaction = {
  id: string;
  type: "purchase" | "deposit" | "reward";
  amount: number; // negative for purchase
  description: string;
  date: string;
};

export type User = {
  id: string;
  mobile: string;
  email: string;
  name: string;
};
