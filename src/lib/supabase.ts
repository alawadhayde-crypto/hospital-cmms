import { createClient }
from "@supabase/supabase-js";

const supabaseUrl =
  "https://sodhbirioudfrinwvmwg.supabase.co";

const supabaseKey =
  "sb_publishable_Jl1nbUd8EHp6Gh4-Wcbghw_hxcU9bWo";

export const supabase =
  createClient(
    supabaseUrl,
    supabaseKey
  );