import { create } from "zustand";
import { supabase } from "./supabaseClient";

export const useAuthStore = create((set) => ({
  user: null,
  isLoading: true,
  authError: null,

  initialize: () => {
    set({ isLoading: true, authError: null });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      set({ user: session?.user ?? null, isLoading: false });
    });

    supabase.auth.getSession().then(
      ({ data, error }) => {
        if (error) {
          set({ authError: error.message, isLoading: false });
          return;
        }

        set({ user: data.session?.user ?? null, isLoading: false });
      },
      (error) => {
        set({
          authError: error instanceof Error ? error.message : String(error),
          isLoading: false,
        });
      },
    );

    return () => subscription.unsubscribe();
  },

  signIn: async (email, password) => {
    set({ authError: null });
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      set({ authError: error.message });
      return false;
    }

    set({ user: data.user });
    return true;
  },

  signUp: async (email, password) => {
    set({ authError: null });
    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      set({ authError: error.message });
      return { success: false, confirmationRequired: false };
    }

    set({ user: data.session?.user ?? null });
    return {
      success: true,
      confirmationRequired: !data.session,
    };
  },

  signOut: async () => {
    set({ authError: null });
    const { error } = await supabase.auth.signOut();

    if (error) {
      set({ authError: error.message });
      return false;
    }

    set({ user: null });
    return true;
  },
}));
