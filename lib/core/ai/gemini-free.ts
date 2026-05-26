export class GeminiFree {
  private static apiKey = process.env.GEMINI_API_KEY;

  // 1. توليد النصوص وهياكل الـ JSON مجاناً وبدقة 100% (Gemini 1.5 Flash)
  static async generateJSON<T>(systemPrompt: string, userPrompt: string): Promise<T | null> {
    if (!this.apiKey) {
      throw new Error("Missing GEMINI_API_KEY in environment variables");
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        },
        contents: [
          {
            role: "user",
            parts: [{ text: userPrompt }]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json", // إجبار خوادم جوجل على إرجاع JSON خالص
          temperature: 0.2
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API failed: ${errText}`);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) return null;

    try {
      return JSON.parse(text) as T;
    } catch {
      return null;
    }
  }

  // 2. توليد المتجهات دلالياً ومجاناً بالكامل للبحث (text-embedding-004)
  static async generateEmbedding(text: string): Promise<number[]> {
    if (!this.apiKey) {
      throw new Error("Missing GEMINI_API_KEY in environment variables");
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${this.apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "models/text-embedding-004",
        content: {
          parts: [{ text: text.trim() }]
        }
      })
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Gemini Embedding Error:", err);
      throw new Error("Failed to generate free Gemini embeddings");
    }

    const data = await response.json();
    return data?.embedding?.values || [];
  }
}
