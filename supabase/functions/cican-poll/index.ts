import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "https://cicangeorgealin.github.io",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

function validUuid(value: unknown): value is string {
  return typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const allowedOrigin = Deno.env.get("ALLOWED_ORIGIN") ?? "https://cicangeorgealin.github.io";
  if (req.headers.get("origin") !== allowedOrigin) return json({ error: "Origin not allowed" }, 403);

  try {
    const body = await req.json();
    if (body.poll_id !== "old-vs-new-euro-banknotes") return json({ error: "Unknown poll" }, 400);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceKey) return json({ error: "Voting service is not configured" }, 503);

    const db = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    if (body.operation === "results") {
      const { data, error } = await db.from("cican_europa_poll_votes").select("choice").eq("poll_id", body.poll_id);
      if (error) throw error;
      const oldVotes = data.filter((row) => row.choice === "old").length;
      const newVotes = data.filter((row) => row.choice === "new").length;
      return json({ old_votes: oldVotes, new_votes: newVotes });
    }

    if (body.operation !== "vote") return json({ error: "Unknown operation" }, 400);
    if (!validUuid(body.voter_id) || !["old", "new"].includes(body.choice) || typeof body.captcha_token !== "string") {
      return json({ error: "Invalid vote details" }, 400);
    }

    const turnstileSecret = Deno.env.get("TURNSTILE_SECRET_KEY");
    if (!turnstileSecret) return json({ error: "Anti-bot verification is not configured" }, 503);

    const verification = new FormData();
    verification.append("secret", turnstileSecret);
    verification.append("response", body.captcha_token);
    const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (forwarded) verification.append("remoteip", forwarded);

    const verifyResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: verification,
    });
    if (!verifyResponse.ok) return json({ error: "Anti-bot verification unavailable" }, 502);
    const challenge = await verifyResponse.json();
    if (!challenge.success || challenge.hostname !== "cicangeorgealin.github.io" || challenge.action !== "cican_europa_vote") {
      return json({ error: "Anti-bot verification failed" }, 403);
    }

    const { error: insertError } = await db.from("cican_europa_poll_votes")
      .insert({ poll_id: body.poll_id, voter_id: body.voter_id, choice: body.choice });
    const alreadyVoted = Boolean(insertError && insertError.code === "23505");
    if (insertError && !alreadyVoted) throw insertError;

    const { data, error: countError } = await db.from("cican_europa_poll_votes").select("choice").eq("poll_id", body.poll_id);
    if (countError) throw countError;
    return json({
      old_votes: data.filter((row) => row.choice === "old").length,
      new_votes: data.filter((row) => row.choice === "new").length,
      already_voted: alreadyVoted,
    });
  } catch (_error) {
    return json({ error: "The poll request could not be completed" }, 500);
  }
});
