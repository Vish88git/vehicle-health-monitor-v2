export default async function handler(req, res) {
  const { vehicleId } = req.query;

  if (!vehicleId) {
    return res.status(400).json({ error: "vehicleId is required" });
  }

  if (req.method === "GET") {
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
      return res.status(500).json({ error: "Failed to fetch telemetry" });
    }
  }

  if (req.method === "POST") {
    try {
      const response = await fetch(
        `https://vehicle-telematics-api-production-cc3b.up.railway.app/api/telemetry/${vehicleId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.TELEMETRY_API_KEY,
          },
          body: JSON.stringify(req.body),
        },
      );
      const data = await response.json();
      return res.status(200).json(data);
    } catch (error) {
      return res.status(500).json({ error: "Failed to post telemetry" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
