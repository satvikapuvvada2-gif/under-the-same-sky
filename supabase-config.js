// Your Supabase connection (I already filled in your Project URL!)
const SUPABASE_URL = 'https://epkfcxxtedtdydezjkia.supabase.co';
const SUPABASE_KEY = 'sb_publishable_CTFQkmgJtcKM0DBS-PvgqQ_0UG5RV_c';

const db = (typeof window.supabase !== 'undefined' && SUPABASE_KEY !== 'PASTE_YOUR_PUBLISHABLE_KEY_HERE')
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;