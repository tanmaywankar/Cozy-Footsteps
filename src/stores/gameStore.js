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

function createDefaultProfile() {
  const starter = {
    display_name: 'Islander',
    town_name: 'Nimbus Isle',
    bio: 'Walking through the clouds.',
    friend_code: generateFriendCode(),
    coins: 250,
    today_steps: 0,
    total_steps: 0,
    active_days: 1,
  };
  storageAdapter.set('profile', starter);
  return starter;
}

export const gameStore = reactive({
  session: null,
  profile: storageAdapter.get('profile', null) || createDefaultProfile(),
  lastSyncedSteps: storageAdapter.get('last_synced_steps', 0),
  friends: [],
  loading: false,
  error: null,

  async init() {
    this.loading = true;
    const { data: { session } } = await supabase.auth.getSession();
    this.session = session;

    if (session?.user) {
      await this.fetchProfile(session.user.id);
      await this.fetchFriends();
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
          display_name: this.profile.display_name || 'Islander',
          town_name: this.profile.town_name || 'Nimbus Isle',
          bio: this.profile.bio || 'Walking through the clouds.',
          friend_code: this.profile.friend_code || generateFriendCode(),
          coins: this.profile.coins ?? 250,
          today_steps: this.profile.today_steps ?? 0,
          total_steps: this.profile.total_steps ?? 0,
          active_days: this.profile.active_days ?? 1,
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
      await this.fetchFriends();
    }

    this.loading = false;
    return true;
  },

  async signOut() {
    await supabase.auth.signOut();
    this.session = null;
    this.lastSyncedSteps = 0;
    this.friends = [];
    storageAdapter.clearAll();
    this.profile = createDefaultProfile();
  },

  async syncSteps(newDailySteps) {
    const delta = Math.max(0, newDailySteps - this.lastSyncedSteps);
    if (delta === 0) return;

    const earnedCoins = Math.floor(delta / 10);

    const updated = {
      ...this.profile,
      today_steps: newDailySteps,
      total_steps: (this.profile.total_steps || 0) + delta,
      coins: (this.profile.coins || 0) + earnedCoins,
    };

    this.lastSyncedSteps = newDailySteps;
    this.profile = updated;

    storageAdapter.set('last_synced_steps', newDailySteps);
    storageAdapter.set('profile', updated);

    if (this.session?.user) {
      await supabase
        .from('profiles')
        .update({
          today_steps: updated.today_steps,
          total_steps: updated.total_steps,
          coins: updated.coins,
          updated_at: new Date().toISOString(),
        })
        .eq('id', this.session.user.id);
    }
  },

  async updateProfile(updates) {
    this.profile = { ...this.profile, ...updates };
    storageAdapter.set('profile', this.profile);

    if (this.session?.user) {
      await supabase
        .from('profiles')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', this.session.user.id);
    }
  },

  async fetchFriends() {
    if (!this.session?.user) return;

    const { data, error } = await supabase
      .from('friendships')
      .select(`
        friend:profiles!friendships_friend_id_fkey (
          id, handle, display_name, town_name, bio, friend_code, today_steps, total_steps
        )
      `)
      .eq('user_id', this.session.user.id);

    if (!error && data) {
      this.friends = data.map((row) => row.friend).filter(Boolean);
    }
  },

  async searchPlayers(query) {
    const clean = query.replace(/^@/, '').trim();
    if (!clean || !this.session?.user) return [];

    const { data, error } = await supabase
      .from('profiles')
      .select('id, handle, display_name, town_name, friend_code')
      .neq('id', this.session.user.id)
      .or(`handle.ilike.%${clean}%,friend_code.ilike.%${clean}%`)
      .limit(10);

    return error ? [] : data;
  },

  async addFriend(friendId) {
    if (!this.session?.user || friendId === this.session.user.id) return false;

    const { error } = await supabase
      .from('friendships')
      .insert({
        user_id: this.session.user.id,
        friend_id: friendId,
        status: 'accepted',
      });

    if (!error) {
      await this.fetchFriends();
      return true;
    }
    return false;
  },
});