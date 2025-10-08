import { createClient } from '@supabase/supabase-js';

// IMPORTANT: You need to create a .env file in the root of your project
// and add your Supabase project URL and anon key.
//
// .env file contents:
// SUPABASE_URL=your-supabase-project-url
// SUPABASE_ANON_KEY=your-supabase-anon-key

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    // In a real app, you might want to show a user-friendly error page.
    throw new Error("Supabase URL and anon key are required. Make sure to set them in your environment variables.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
