export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { vehicleId } = req.query;

  if (!vehicleId) {
    return res.status(400).json({ error: "vehicleId is required" });
  }

  try {
    const response = await fetch(
      `https://vehicle-telematics-api-production-cc3b.up.railway.app/api/telemetry/${vehicleId}`,
      {
        headers: {
          "x-api-key": process.env.TELEMETRY_API_KEY,
        },
      },
    );

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: "Failed to reach Telemetry API" });
  }
}
