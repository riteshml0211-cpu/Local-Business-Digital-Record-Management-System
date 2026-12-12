import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://kafnnuuqtictdhywssok.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_IrZwTU3V8FbiRZVdmAlGow_EEr4o8wx';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
