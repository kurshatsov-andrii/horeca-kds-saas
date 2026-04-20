export type KdsStatus = "new" | "prep" | "ready";

export type KdsOrder = {
  id: string;
  status: KdsStatus;
  table_number: number;
  created_at: string;
  items?: { name: string; quantity: number; modifiers?: string[] }[];
};
