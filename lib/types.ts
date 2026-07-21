export type AgentStatus = "pending" | "approved" | "rejected";

export type Agent = {
  id: string;
  developer_id: string | null;
  category_id: string | null;
  name: string;
  description: string;
  features: string[];
  screenshots: string[];
  color: string;
  price_cents: number;
  version: string;
  docs_url: string | null;
  status: AgentStatus;
  created_at: string;
  updated_at: string;
  developer_name?: string | null;
  rating?: number | null;
  review_count?: number;
};

export type Category = { id: string; name: string };

export type Profile = {
  id: string;
  email: string;
  name: string | null;
  role: "user" | "developer" | "admin";
  avatar_url: string | null;
  banned: boolean;
  created_at: string;
};

export type Review = {
  id: string;
  agent_id: string;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
  reviewer_name?: string | null;
};

export type Purchase = {
  id: string;
  user_id: string;
  agent_id: string;
  stripe_session_id: string | null;
  amount_cents: number;
  created_at: string;
};

export type Notification = {
  id: string;
  user_id: string;
  type: string;
  message: string;
  read: boolean;
  created_at: string;
};
