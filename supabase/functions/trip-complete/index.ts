import { serve } from "std/server";

serve(async (req) => {
  const payload = await req.json();

  // TODO: Replace with Mapbox Map Matching + LTA DataMall integration.
  // For now, echo the payload to confirm wiring.

  return new Response(
    JSON.stringify({
      message: "Trip processed (stubbed)",
      received: payload,
    }),
    {
      headers: { "Content-Type": "application/json" },
    },
  );
});

