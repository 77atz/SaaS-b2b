'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ApiKeyRecord, ChatMessageRecord, ClientRecord, DemoUser } from '@/lib/types';

const STORAGE_KEY = 'nexus-b2b-front-demo-v1';

type ClientInput = {
  name: string;
  email: string | null;
  company: string | null;
};

type DemoState = {
  user: DemoUser | null;
  clients: ClientRecord[];
  apiKeys: ApiKeyRecord[];
  messages: ChatMessageRecord[];
};

type DemoContextValue = DemoState & {
  hydrated: boolean;
  login: (email: string) => void;
  logout: () => void;
  addClient: (input: ClientInput) => ClientRecord;
  deleteClient: (id: string) => void;
  createApiKey: (name: string) => { record: ApiKeyRecord; secret: string };
  revokeApiKey: (id: string) => void;
  addChatMessage: (content: string) => ChatMessageRecord;
};

const emptyState: DemoState = {
  user: null,
  clients: [],
  apiKeys: [],
  messages: [],
};

const DemoContext = createContext<DemoContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function makeDemoSecret(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `nx_${hex.slice(0, 32)}`;
}

function readStoredState(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return emptyState;
    }

    const parsed = JSON.parse(raw) as Partial<DemoState>;
    return {
      user: parsed.user ?? null,
      clients: Array.isArray(parsed.clients) ? parsed.clients : [],
      apiKeys: Array.isArray(parsed.apiKeys) ? parsed.apiKeys : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
    };
  } catch {
    return emptyState;
  }
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(emptyState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStoredState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, hydrated]);

  const login = useCallback((email: string) => {
    setState((current) => ({
      ...current,
      user: { id: makeId('user'), email },
    }));
  }, []);

  const logout = useCallback(() => {
    setState((current) => ({ ...current, user: null }));
  }, []);

  const addClient = useCallback((input: ClientInput) => {
    const client: ClientRecord = {
      id: makeId('client'),
      ...input,
      created_at: new Date().toISOString(),
    };
    setState((current) => ({ ...current, clients: [client, ...current.clients] }));
    return client;
  }, []);

  const deleteClient = useCallback((id: string) => {
    setState((current) => ({
      ...current,
      clients: current.clients.filter((client) => client.id !== id),
    }));
  }, []);

  const createApiKey = useCallback((name: string) => {
    const secret = makeDemoSecret();
    const record: ApiKeyRecord = {
      id: makeId('key'),
      name,
      prefix: secret.slice(0, 13),
      last_used_at: null,
      revoked_at: null,
      created_at: new Date().toISOString(),
    };
    setState((current) => ({ ...current, apiKeys: [record, ...current.apiKeys] }));
    return { record, secret };
  }, []);

  const revokeApiKey = useCallback((id: string) => {
    setState((current) => ({
      ...current,
      apiKeys: current.apiKeys.map((apiKey) => (
        apiKey.id === id ? { ...apiKey, revoked_at: new Date().toISOString() } : apiKey
      )),
    }));
  }, []);

  const addChatMessage = useCallback((content: string) => {
    const message: ChatMessageRecord = {
      id: makeId('message'),
      role: 'user',
      content,
      created_at: new Date().toISOString(),
    };
    setState((current) => ({ ...current, messages: [...current.messages, message] }));
    return message;
  }, []);

  const value = useMemo<DemoContextValue>(() => ({
    ...state,
    hydrated,
    login,
    logout,
    addClient,
    deleteClient,
    createApiKey,
    revokeApiKey,
    addChatMessage,
  }), [state, hydrated, login, logout, addClient, deleteClient, createApiKey, revokeApiKey, addChatMessage]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const context = useContext(DemoContext);

  if (!context) {
    throw new Error('useDemo must be used inside DemoProvider.');
  }

  return context;
}
