import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'



const supabaseUrl = "https://sqyrrnqpxmuopvgjoquu.supabase.co"
const supabasePublishableKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNxeXJybnFweG11b3B2Z2pvcXV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3NDMxNjEsImV4cCI6MjA3MTMxOTE2MX0.2B7KV81ap5kuigSXJtImorATqkXaXE9YCQkTm8KjmLI"




export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})