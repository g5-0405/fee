import { create } from 'zustand';
import { toast } from 'react-toastify';
import { supabase } from './supabaseClient';

export const useStudentStore = create((set) => ({
    students: [],

    user: null,
    //--Authentication actions--
    signUp: async (email, password) => {
        try {
            const { data, error } = await supabase.auth.signUp({ email, password });
            if (error) throw error;
            set({ user: data.user });
            toast.success(
                'Sign up successful! Please check your email for confirmation.'
            );
        } catch (err) {
            toast.error(err.message || 'Sign up failed....');
        }
    },

    signIn: async (email, password) => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({ 
                email, 
                password,
             });
            if (error) throw error;
            set({ user: data.user });
            toast.success('Sign in successful!');
        } catch (err) {
            toast.error(err.message || 'Sign in failed....');
        }
    },

    signOut: async () => {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            set({ user: null, students: [] });
            toast.success('Sign out successful!');
        } catch (err) {
            toast.error(err.message || 'Sign out failed....');
        }
    },

    getRecords: async () => {
        try {
            const { data, error } = await supabase
            .from('students')
            .select('*')
            .order('id', { ascending: true });
            //select * from students order by id asc

            if (error) throw error;
            set({ students: data });
        } catch (err) {
            toast.error(err.message || 'Failed to fetch records....');
        }
    },

    addRecord: async (newStudent) => {
        try {
            const { data, error } = await supabase
            .from('students')
            .insert([newStudent])
            .select();

            if (error) throw error;

            set((store) => ({ 
                students: [...store.students, data[0]],
             }));
            toast.success('Student added successfully!');
        } catch (err) {
            toast.error(err.message || 'Failed to add student....');
        }
    },



    updateRecord: async (id, updatedStudent) => {
        try {
            const { data, error } = await supabase
                .from('students')
                .update(updatedStudent)
                .eq('id', id)
                .select();

            if (error) throw error;

            set((store) => ({
                students: store.students.map((student) => 
                    student.id === id ? data[0] : student,
                ),
            }));
            toast.success('Student record updated!');
        } catch (err) {
            toast.error(err.message || 'Action Failed....');
        }
    },

    deleteRecord: async (id) => {
        try {
            const { error } = await supabase.from('students').delete().eq('id', id);
            if (error) throw error;
            set((store) => ({
                students: store.students.filter((student) => student.id !== id),
            }));
            toast.success('Record deleted successfully!');
        } catch (err) {
            toast.error(err.message || 'Failed to delete record....');
        }
    },
}));

