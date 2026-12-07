import { create } from "zustand";
import { supabase } from "./supabaseClient";

export const useNotesStore = create((set) => ({
  notes: [],
  loading: false,
  error: null,

  fetchNotes: async (userId) => {
    set({ loading: true, error: null, notes: [] });
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      set({ error: error.message, loading: false });
      return false;
    }

    set({ notes: data, loading: false });
    return true;
  },

  addNote: async (title, content, userId) => {
    set({ error: null });
    const { data, error } = await supabase
      .from("notes")
      .insert([{ title, content, user_id: userId }])
      .select()
      .single();

    if (error) {
      set({ error: error.message });
      return false;
    }

    set((state) => ({ notes: [data, ...state.notes] }));
    return true;
  },

  updateNote: async (id, title, content, userId) => {
    set({ error: null });
    const { data, error } = await supabase
      .from("notes")
      .update({ title, content })
      .eq("id", id)
      .eq("user_id", userId)
      .select()
      .single();

    if (error) {
      set({ error: error.message });
      return false;
    }

    set((state) => ({
      notes: state.notes.map((note) => (note.id === id ? data : note)),
    }));
    return true;
  },

  deleteNote: async (id, userId) => {
    set({ error: null });
    const { error } = await supabase
      .from("notes")
      .delete()
      .eq("id", id)
      .eq("user_id", userId);

    if (error) {
      set({ error: error.message });
      return false;
    }

    set((state) => ({
      notes: state.notes.filter((note) => note.id !== id),
    }));
    return true;
  },

  clearNotes: () => set({ notes: [], loading: false, error: null }),
}));
