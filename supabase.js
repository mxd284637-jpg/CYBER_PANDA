
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL ="https://vqriyzmjstimtbwxqrmi.supabase.co";

const SUPABASE_KEY ="sb_publishable_fLgzQGkrorKq0G1qlfmz6Q_lckxOUUC";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
