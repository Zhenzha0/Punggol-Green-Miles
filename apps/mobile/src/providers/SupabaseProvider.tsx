import type { Session } from "@supabase/supabase-js";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

type Credentials = {
  email: string;
  password: string;
};

type SupabaseContextValue = {
  session: Session | null;
  isLoading: boolean;
  isConfigured: boolean;
  isDemoSession: boolean;
  signIn: (credentials: Credentials) => Promise<void>;
  signOut: () => Promise<void>;
  activateDemoSession: () => void;
};

const SupabaseContext = createContext<SupabaseContextValue>({
  session: null,
  isLoading: true,
  isConfigured: isSupabaseConfigured,
  isDemoSession: !isSupabaseConfigured,
  signIn: async () => undefined,
  signOut: async () => undefined,
  activateDemoSession: () => undefined,
});

export const SupabaseProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoSession, setIsDemoSession] = useState(!isSupabaseConfigured);

  useEffect(() => {
    if (session) {
      setIsDemoSession(false);
    }
  }, [session]);

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    const client = supabase;

    const init = async () => {
      if (!client) {
        return;
      }

      const { data } = await client.auth.getSession();
      setSession(data.session ?? null);
      setIsLoading(false);
    };

    void init();

    const { data: listener } = client.auth.onAuthStateChange((_, newSession) => {
      setSession(newSession);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async ({ email, password }: Credentials) => {
    if (!supabase) {
      setIsDemoSession(true);
      return;
    }

    setIsLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setIsLoading(false);
      throw error;
    }

    setIsLoading(false);
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) {
      return;
    }

    setIsLoading(true);
    const { error } = await supabase.auth.signOut();
    setIsLoading(false);
    if (error) {
      throw error;
    }
  }, []);

  const value = useMemo(
    () => ({
      session,
      isLoading,
      isConfigured: isSupabaseConfigured,
      isDemoSession,
      signIn,
      signOut,
      activateDemoSession: () => setIsDemoSession(true),
    }),
    [session, isLoading, signIn, signOut, isDemoSession],
  );

  return <SupabaseContext.Provider value={value}>{children}</SupabaseContext.Provider>;
};

export const useSupabase = () => useContext(SupabaseContext);

