export async function analyzeImageWithClaude(base64Image, mimeType) {
  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        base64Image,
        mimeType
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(`Server Error: ${response.status} ${errorData?.error || ''}`);
    }

    const data = await response.json();
    
    // Extract JSON from response text (handles potential markdown block formatting from Claude)
    const responseText = data.content?.[0]?.text || "";
    let jsonMatch = responseText.match(/```json\n([\s\S]*)\n```/);
    if (!jsonMatch) {
      jsonMatch = responseText.match(/```\n([\s\S]*)\n```/);
    }
    
    const jsonStr = jsonMatch ? jsonMatch[1] : responseText;
    
    try {
      const parsedData = JSON.parse(jsonStr);
      return parsedData;
    } catch (e) {
      throw new Error("Failed to parse AI response as JSON: " + jsonStr);
    }

  } catch (error) {
    console.error("AI Analysis failed:", error);
    throw error;
  }
}
