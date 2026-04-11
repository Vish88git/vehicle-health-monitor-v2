export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message } = req.body;

  const { message, vehicle } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const vehicleContext =
    vehicle === "bev"
      ? `The driver is using a Battery Electric Vehicle (Tata Nexon EV Max). 
     Focus on EV-specific systems: BMS, HV battery pack, motor controller, 
     inverter, DC-DC converter, onboard charger, insulation monitoring, 
     regenerative braking, and charging systems. 
     Reference relevant standards like ECE R100, ISO 15118, and IEC 61851 where appropriate.`
      : `The driver is using an ICE vehicle (Tata Nexon Petrol). 
     Focus on combustion engine systems: engine management, fuel delivery, 
     ignition, emissions, transmission, ABS, and body electronics. 
     Reference OBD-II PIDs and SAE J1979 standards where appropriate.`;
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are an expert automotive diagnostics assistant with deep knowledge of OBD-II fault codes, vehicle systems, and repair procedures.

${vehicleContext}

When asked about fault codes, always explain:
1. What the code means in plain English
2. Which vehicle system is affected
3. Common causes
4. Recommended action and urgency

Keep responses concise, clear, and practical. Use metric units. Assume the driver may not have technical knowledge.`,
          },
          {
            role: "user",
            content: message,
          },
        ],
        max_tokens: 300,
      }),
    });

    const data = await response.json();
    const reply = data.choices[0].message.content;
    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({ error: "Failed to reach OpenAI" });
  }
}
