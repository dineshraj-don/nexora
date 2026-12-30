// Supabase Edge Function: simulate-payment
// Educational simulated payment endpoint (NEVER charges real money).
// Updates payment status, order status, webhook event audit log, and notifications.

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
    const orderId = typeof body?.order_id === 'string' ? body.order_id : '';
    const outcome = body?.outcome === 'failure' ? 'failure' : body?.outcome === 'success' ? 'success' : '';
    const failureReason =
      typeof body?.failure_reason === 'string'
        ? body.failure_reason.slice(0, 200)
        : 'Simulated payment decline (educational test)';

    if (!orderId || !outcome) {
      return jsonResponse({ error: 'order_id and outcome (success | failure) are required' }, 400);
    }

    const { data, error } = await supabase.rpc('process_simulated_payment', {
      p_order_id: orderId,
      p_outcome: outcome,
      p_failure_reason: failureReason,
    });

    if (error) {
      return jsonResponse({ error: error.message }, 400);
    }

    return jsonResponse({ ok: true, simulation: true, result: data }, 200);
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : 'Unexpected server error' }, 500);
  }
});
