import { reactive } from 'vue';
import { supabase } from '../lib/supabase';
import { storageAdapter } from '../services/storageAdapter';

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
    this.loading = false;
  },
});