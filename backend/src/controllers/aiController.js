import Anthropic from "@anthropic-ai/sdk";
import History from "../models/History.js";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

function extractJSON(text) {
  const cleaned = text
    .trim()
    .replace(/^```json/, "")
    .replace(/^```/, "")
    .replace(/```$/, "")
    .trim();
  return JSON.parse(cleaned);
}

export async function recommendCrop(req, res) {
  try {
    const { nitrogen, phosphorus, potassium, ph, temperature, humidity, rainfall, soilType, region } = req.body;

    if (!nitrogen || !phosphorus || !potassium || !ph || !temperature || !humidity || !rainfall) {
      return res.status(400).json({ message: "Please provide all soil and climate values." });
    }

    const systemPrompt = `You are an agricultural AI expert specializing in crop recommendation for Indian farming conditions. Given soil and climate data, recommend the top 3 most suitable crops. Respond ONLY with valid JSON, no markdown, no preamble. Format:
{
  "crops": [
    {"name": "English crop name", "name_ta": "Tamil name", "match_percent": 92, "season": "season name", "reason": "1 short sentence why this crop fits"}
  ],
  "explanation": "2-3 sentence overall explanation in simple English about the soil/climate analysis and general advice for this farmer"
}`;

    const userMsg = `Soil & Climate Data:
- Nitrogen (N): ${nitrogen} kg/ha
- Phosphorus (P): ${phosphorus} kg/ha
- Potassium (K): ${potassium} kg/ha
- Soil pH: ${ph}
- Temperature: ${temperature}°C
- Humidity: ${humidity}%
- Rainfall: ${rainfall} mm
- Soil Type: ${soilType || "Not specified"}
- Region: ${region || "India"}

Recommend top 3 crops as JSON.`;

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: userMsg }],
    });

    const textBlock = message.content.find((c) => c.type === "text");
    const result = extractJSON(textBlock.text);

    // Save to history (req.userId set by auth middleware)
    await History.create({
      user: req.userId,
      type: "crop_recommendation",
      inputData: { nitrogen, phosphorus, potassium, ph, temperature, humidity, rainfall, soilType, region },
      result,
    });

    res.json(result);
  } catch (err) {
    console.error("Crop recommendation error:", err);
    res.status(500).json({ message: "Could not get crop recommendation. Please try again." });
  }
}

export async function detectDisease(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a leaf image." });
    }

    const base64Image = req.file.buffer.toString("base64");
    const mediaType = req.file.mimetype;

    const systemPrompt = `You are a plant pathology AI expert. Analyze the leaf image for diseases common in Indian agriculture. Respond ONLY with valid JSON, no markdown, no preamble. Format:
{
  "is_healthy": false,
  "disease_name": "English disease name (or 'Healthy' if no disease)",
  "disease_name_ta": "Tamil name",
  "confidence": 87,
  "description": "1-2 sentence plain explanation of what's happening to the plant",
  "treatment_steps": ["step 1", "step 2", "step 3", "step 4"],
  "prevention_tip": "1 sentence prevention tip for future"
}`;

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: mediaType, data: base64Image } },
            { type: "text", text: "Analyze this plant leaf image for disease. Respond with the JSON format specified in the system prompt." },
          ],
        },
      ],
    });

    const textBlock = message.content.find((c) => c.type === "text");
    const result = extractJSON(textBlock.text);

    await History.create({
      user: req.userId,
      type: "disease_detection",
      inputData: { fileName: req.file.originalname },
      result,
    });

    res.json(result);
  } catch (err) {
    console.error("Disease detection error:", err);
    res.status(500).json({ message: "Could not analyze the image. Please try again with a clearer photo." });
  }
}

export async function getHistory(req, res) {
  try {
    const { type } = req.query;
    const filter = { user: req.userId };
    if (type) filter.type = type;

    const history = await History.find(filter).sort({ createdAt: -1 }).limit(50);
    res.json({ history });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not fetch history." });
  }
}
