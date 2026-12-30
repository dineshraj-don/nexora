// Supabase Edge Function: create-order
// Verifies the authenticated JWT and delegates to the atomic PostgreSQL
// RPC create_order_from_cart() which locks inventory, validates coupons,
// computes totals in integer paise, and prevents duplicate orders.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders, jsonResponse } from '../_shared/cors.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return jsonResponse({ error: 'Missing Authorization header' }, 401);
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? '';

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return jsonResponse({ error: 'Invalid or expired session' }, 401);
    }

    const body = await req.json();
    const addressId = typeof body?.address_id === 'string' ? body.address_id : '';
    const couponCode = typeof body?.coupon_code === 'string' ? body.coupon_code : null;
    const idempotencyKey = typeof body?.idempotency_key === 'string' ? body.idempotency_key : null;
    const notes = typeof body?.notes === 'string' ? body.notes.slice(0, 500) : null;

    if (!addressId) {
      return jsonResponse({ error: 'address_id is required' }, 400);
    }

    const { data, error } = await supabase.rpc('create_order_from_cart', {
      p_address_id: addressId,
      p_coupon_code: couponCode,
      p_idempotency_key: idempotencyKey,
      p_notes: notes,
    });

    if (error) {
      return jsonResponse({ error: error.message }, 400);
    }

    return jsonResponse({ ok: true, order: data }, 200);
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : 'Unexpected server error' }, 500);
  }
});
