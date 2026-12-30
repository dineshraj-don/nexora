// Supabase Edge Function: razorpay-webhook (OPTIONAL test-mode template)
// Verifies HMAC-SHA256 signature using RAZORPAY_WEBHOOK_SECRET from Supabase secrets.
// NEVER hardcode secrets or expose them to the frontend!

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders, jsonResponse } from '../_shared/cors.ts';

async function verifySignature(payload: string, signature: string, secret: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  const computedHex = Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return computedHex === signature;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const webhookSecret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET');
    if (!webhookSecret) {
      return jsonResponse(
        { error: 'Razorpay webhook is not configured. Use simulated payments for learning.' },
        503
      );
    }

    const rawBody = await req.text();
    const signature = req.headers.get('x-razorpay-signature') ?? '';

    const isValid = await verifySignature(rawBody, signature, webhookSecret);
    if (!isValid) {
      return jsonResponse({ error: 'Invalid webhook signature' }, 401);
    }

    const event = JSON.parse(rawBody);
    const eventId = event?.event_id ?? `${event?.event}_${Date.now()}`;

    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    // Idempotent insert: duplicate webhook deliveries are safely ignored
    const { error } = await supabase.from('payment_webhook_events').upsert(
      {
        provider: 'razorpay_test',
        event_id: eventId,
        event_type: event?.event ?? 'unknown',
        payload: event,
        processed: true,
        processed_at: new Date().toISOString(),
      },
      { onConflict: 'event_id', ignoreDuplicates: true }
    );

    if (error) {
      return jsonResponse({ error: error.message }, 500);
    }

    return jsonResponse({ ok: true, received: eventId }, 200);
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : 'Webhook error' }, 500);
  }
});
