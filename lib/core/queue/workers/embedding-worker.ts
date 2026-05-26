import { Telemetry } from "@/lib/core/observability/telemetry";
import { SemanticMemoryEngine } from "@/lib/core/product/career/semantic-memory";

export class EmbeddingWorker {
  static async execute(payload: any): Promise<void> {
    return Telemetry.startSpan("worker.embedding.execute", async () => {
      Telemetry.info("worker.embedding.start", "Embedding Worker started vector calculation", { payload });
      
      if (!payload.userId || !payload.content) {
        throw new Error("Embedding payload is missing userId or content");
      }

      // توليد وحفظ المتجه دلالياً في قاعدة البيانات مجاناً بـ Gemini
      await SemanticMemoryEngine.saveMemory(payload.userId, payload.key || "behavior", payload.content);
      
      Telemetry.info("worker.embedding.completed", "Embedding Worker completed vector storage successfully");
    });
  }
}
