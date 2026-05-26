import { AIProvider, AIRequest, AIResult } from "../contracts/ai-provider";
import crypto from "crypto";

export class GeminiProvider implements AIProvider {
  readonly name = "gemini" as const;
  private apiKey = process.env.GEMINI_API_KEY;

  async generate(request: AIRequest): Promise<AIResult> {
    if (!this.apiKey) {
      return {
        success: false,
        error: { 
          code: "CONFIG_ERROR", 
          message: "GEMINI_API_KEY is missing in your .env.local file", 
          retryable: false 
        },
      };
    }

    const start = Date.now();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`;

    // فصل رسالة النظام الأساسية (System Prompt) عن محتوى العميل لتتوافق مع معايير جوجل
    const systemMessage = request.messages.find(m => m.role === "system");
    const userMessages = request.messages.filter(m => m.role !== "system");

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: systemMessage ? { parts: [{ text: systemMessage.content }] } : undefined,
          contents: userMessages.map(m => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }]
          })),
          generationConfig: {
            // تفعيل الـ JSON Mode الموحد لضمان كفاءة معالجة السيرفر
            responseMimeType: request.responseFormat?.type === "json_object" ? "application/json" : "text/plain",
            temperature: request.temperature || 0.2
          }
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        return {
          success: false,
          error: { code: "GEMINI_API_ERROR", message: errText, retryable: true },
        };
      }

      const resData = await response.json();
      const content = resData?.candidates?.[0]?.content?.parts?.[0]?.text || "";

      return {
        success: true,
        data: {
          id: `gemini_${crypto.randomUUID()}`,
          content,
          usage: {
            promptTokens: 0,
            completionTokens: 0,
            totalTokens: 0,
          },
          metadata: {
            provider: "gemini",
            model: "gemini-1.5-flash",
            latencyMs: Date.now() - start,
            requestId: request.context.requestId,
          },
          finishReason: "stop",
        }
      };
    } catch (err: any) {
      return {
        success: false,
        error: { code: "NETWORK_ERROR", message: err.message || "Network request failed", retryable: true },
      };
    }
  }
}
