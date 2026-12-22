export type DemoUser = {
  id: string;
  email: string;
};

export type ClientRecord = {
  id: string;
  name: string;
  email: string | null;
  company: string | null;
  created_at: string;
};

export type ApiKeyRecord = {
  id: string;
  name: string;
  prefix: string;
  last_used_at: string | null;
  revoked_at: string | null;
  created_at: string;
};

export type ChatMessageRecord = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
};

export type ActivityRecord = {
  id: string;
  type: 'client' | 'api_key' | 'message';
  label: string;
  created_at: string;
};
