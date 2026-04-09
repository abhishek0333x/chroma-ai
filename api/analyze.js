export const config = {
  runtime: 'edge', // Using Edge runtime since it's fast and doesn't rely on Node APIs
};

const SYSTEM_PROMPT = `You are a professional photographer and film simulation expert. Analyze this photo and recommend the BEST film simulation from this list: PROVIA, VELVIA, ASTIA, C.CHROME, C.NEG, NOS.NEG, ETERNA, BLEACH, ACROS, ACROS+R, PORTRA, EKTAR, HP5, CINE.800T, AGFA. Consider: lighting conditions, subject matter, mood, colors, scene type (portrait, landscape, street, architecture, food, etc.). Respond ONLY as JSON with fields: recommended, confidence, reason, scene_type, lighting, mood, alternatives. Ensure the 'recommended' field maps out correctly.`;

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json();
    const { base64Image, mimeType } = body;

    if (!base64Image || !mimeType) {
      return new Response(JSON.stringify({ error: 'Missing base64Image or mimeType' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
       return new Response(JSON.stringify({ error: 'ANTHROPIC_API_KEY is not configured on the server.' }), {
         status: 500,
         headers: { 'Content-Type': 'application/json' }
       });
    }

    // Strip prefix if necessary
    const base64Data = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

    const payload = {
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mimeType,
                data: base64Data
              }
            },
            {
              type: "text",
              text: "Analyze this image and return the recommended simulation in the requested JSON format."
            }
          ]
        }
      ]
    };

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(`Anthropic API Error: ${response.status} - ${errorData ? JSON.stringify(errorData) : response.statusText}`);
    }

    const data = await response.json();
    
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error("Vercel Edge Proxy Error:", error);
    return new Response(JSON.stringify({ error: error.message || "Internal Server Error" }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
