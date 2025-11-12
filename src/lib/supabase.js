// src/lib/supabase.js
import 'react-native-url-polyfill/auto'; // MUST be first
import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';


const SUPABASE_URL = Constants.manifest.extra.SUPABASE_URL;
const SUPABASE_ANON_KEY = Constants.manifest.extra.SUPABASE_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: true },
});


// Later, use environment management like expo-constants or dotenv for production.