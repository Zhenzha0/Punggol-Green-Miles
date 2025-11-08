import { serve } from "std/server";

serve(async () => {
  // TODO: call pg_cron or refresh materialized views once they exist.
  return new Response(
    JSON.stringify({
      message: "Analytics refresh scheduled (stub).",
    }),
    { headers: { "Content-Type": "application/json" } },
  );
});

