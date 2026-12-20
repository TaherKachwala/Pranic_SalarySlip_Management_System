import { createClient } from '@supabase/supabase-js';
import { triggerRestore } from '../../api/db-wake.js';

const options = {
  global: {
    fetch: async (url, init) => {
      const res = await fetch(url, init);
      if (!res.ok && res.status >= 500) triggerRestore();
      return res;
    },
  },
};

// Allow REST queries on Node < 22 (where global WebSocket is missing)
if (typeof globalThis.WebSocket === 'undefined') {
  options.realtime = { transport: class {} };
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  options
);

export default supabase;
