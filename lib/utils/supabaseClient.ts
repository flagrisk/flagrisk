import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

export const supabaseClient = createClient(
  'https://ijvxnysxltrxppnwmxpp.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlqdnhueXN4bHRyeHBwbndteHBwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzkxODc4NzUsImV4cCI6MjA1NDc2Mzg3NX0.OB82g7bpRjK-vNFDYoMuJ6QAh2zlREVMlYSPjopI_M4',
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);
