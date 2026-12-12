import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://cznckbnqxxwmatuqhxly.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_2G2nds2bhLzG1FwUvMf3RQ_6hsZqg5g';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
