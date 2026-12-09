import { reactive } from 'vue';
import { supabase } from '../lib/supabase';
import { storageAdapter } from '../services/storageAdapter';

function generateFriendCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'CF-';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export const gameStore = reactive({
  session: null,
  profile: storageAdapter.get('profile', null),
  friends: [],
  loading: false,
  error: null,

  async init() {
    this.loading = true;
    const { data: { session } } = await supabase.auth.getSession();
    this.session = session;

    if (session?.user) {
      await this.fetchProfile(session.user.id);
    }

    this.loading = false;
  },

  async fetchProfile(userId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (!error && data) {
      this.profile = data;
      storageAdapter.set('profile', data);
    }
  },

  async signUp({ email, password }) {
    this.loading = true;
    this.error = null;

    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
      this.error = error.message;
      this.loading = false;
      return false;
    }

    if (data.user) {
      this.session = data.session;
      const tempHandle = `player_${data.user.id.slice(0, 8)}`;

      const { data: inserted, error: profileErr } = await supabase
        .from('profiles')
        .insert({
          id: data.user.id,
          handle: tempHandle,
          display_name: 'Islander',
          town_name: 'Nimbus Isle',
          friend_code: generateFriendCode(),
        })
        .select()
        .single();

      if (profileErr) {
        this.error = profileErr.message;
        this.loading = false;
        return false;
      }

      this.profile = inserted;
      storageAdapter.set('profile', inserted);
    }

    this.loading = false;
    return true;
  },

  async signIn({ email, password }) {
    this.loading = true;
    this.error = null;

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      this.error = error.message;
      this.loading = false;
      return false;
    }

    this.session = data.session;
    if (data.user) {
      await this.fetchProfile(data.user.id);
    }

    this.loading = false;
    return true;
  },

  async signOut() {
    await supabase.auth.signOut();
    this.session = null;
    this.profile = null;
    this.friends = [];
    storageAdapter.clearAll();
  },
});