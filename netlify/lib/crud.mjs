import supabase from './db-client.mjs';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  });
}

function pickFields(source, fields) {
  const result = {};
  for (const field of fields) {
    if (field in source) result[field] = source[field];
  }
  return result;
}

/**
 * Create a Netlify Function handler for standard CRUD operations on a Supabase table.
 */
export function createCrudHandler({ table, insertFields, orderBy = [{ column: 'id', ascending: true }] }) {
  return async function handler(req) {
    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    try {
      if (req.method === 'GET') {
        let query = supabase.from(table).select('*');
        for (const { column, ascending } of orderBy) {
          query = query.order(column, { ascending });
        }
        const { data, error } = await query;
        if (error) throw error;
        return jsonResponse(data, 200);
      }

      if (req.method === 'POST') {
        const body = await req.json();
        const payload = pickFields(body, insertFields);
        const { data, error } = await supabase.from(table).insert(payload).select().single();
        if (error) throw error;
        return jsonResponse(data, 201);
      }

      if (req.method === 'PUT') {
        const { id, ...updates } = await req.json();
        const { data, error } = await supabase.from(table).update(updates).eq('id', id).select().single();
        if (error) throw error;
        return jsonResponse(data, 200);
      }

      if (req.method === 'DELETE') {
        const { id } = await req.json();
        const { error } = await supabase.from(table).delete().eq('id', id);
        if (error) throw error;
        return jsonResponse({ ok: true }, 200);
      }

      return jsonResponse({ error: 'Method not allowed' }, 405);
    } catch (err) {
      console.error(err);
      return jsonResponse({ error: err.message }, 500);
    }
  };
}
