export type Resume = {
  id?: string;
  user_id: string;
  resume_text: string;
  improved_text?: string;
  score: number;
  created_at?: string;
};
