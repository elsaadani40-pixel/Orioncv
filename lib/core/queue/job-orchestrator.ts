import { createSupabaseServer } from "@/lib/supabase/server";
import { Telemetry } from "@/lib/core/observability/telemetry";
import { AIWorker } from "./workers/ai-worker";
import { ExportWorker } from "./workers/export-worker";
import { EmbeddingWorker } from "./workers/embedding-worker";

export class JobOrchestrator {
  
  // أ) موجه العمليات الذكي: يوزع المهام على الـ Workers المتخصصين (Orchestration Router)
  static async routeAndExecute(job: any): Promise<void> {
    switch (job.job_type) {
      case "ai_reasoning":
        await AIWorker.execute(job.payload);
        break;
      case "pdf_export":
        await ExportWorker.execute(job.payload);
        break;
      case "vector_embedding":
        await EmbeddingWorker.execute(job.payload);
        break;
      default:
        throw new Error(`Unsupported job type: ${job.job_type}`);
    }
  }

  // ب) الملتقط والمنسق المركزي مع حارس الـ Dead-letter Queue والـ Retry Engine
  static async orchestrate(): Promise<void> {
    const supabase = await createSupabaseServer();

    // 1. تشغيل فاحص الصحة التلقائي أولاً لتنظيف وتحرير المهام المعلقة (Worker Health Monitor)
    await this.monitorWorkerHealth();

    // 2. التقاط المهمة التالية المجدولة في الطابور
    const { data: job, error: fetchError } = await supabase
      .from("background_jobs")
      .select("*")
      .eq("status", "queued")
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();

    if (fetchError || !job) return;

    const started = Date.now();
    const nextAttempt = job.attempts + 1;

    // 3. قفل المهمة وتحويل حالتها إلى processing (Job Lock)
    await supabase
      .from("background_jobs")
      .update({
        status: "processing",
        attempts: nextAttempt,
        updated_at: new Date().toISOString(),
      })
      .eq("id", job.id);

    try {
      // التوجيه للمشغل المعني بالعملية
      await this.routeAndExecute(job);

      // 4. تحديث الحالة لمكتملة عند النجاح
      await supabase
        .from("background_jobs")
        .update({
          status: "completed",
          updated_at: new Date().toISOString(),
        })
        .eq("id", job.id);

      Telemetry.info("orchestrator.job.success", "Job executed successfully via specialized worker", { jobId: job.id, durationMs: Date.now() - started });
    } catch (err: any) {
      // 5. حارس الـ Dead-letter Queue والـ Retry Engine
      const isFailedPermanently = nextAttempt >= job.max_attempts;

      await supabase
        .from("background_jobs")
        .update({
          status: isFailedPermanently ? "failed" : "queued", // نقلها لقسم المهام الفاشلة نهائياً (Dead-letter Queue) في حال استنفاد المحاولات
          error_message: err.message,
          updated_at: new Date().toISOString(),
        })
        .eq("id", job.id);

      Telemetry.error("orchestrator.job.failed", "Job execution failed", { jobId: job.id, retryable: !isFailedPermanently, error: err.message });
    }
  }

  // ج) فاحص ومراقب الصحة التلقائي (Worker Health Monitor)
  private static async monitorWorkerHealth(): Promise<void> {
    const supabase = await createSupabaseServer();
    const timeoutThreshold = new Date(Date.now() - 5 * 60 * 1000).toISOString(); // 5 دقائق كحد أقصى للعملية السحابية

    // البحث عن المهام العالقة في حالة "processing" لأكثر من 5 دقائق (بسبب توقف السيرفر المفاجئ)
    const { data: stuckJobs } = await supabase
      .from("background_jobs")
      .select("id, attempts, max_attempts")
      .eq("status", "processing")
      .lt("updated_at", timeoutThreshold);

    if (!stuckJobs || stuckJobs.length === 0) return;

    Telemetry.warn("monitor.health.cleanup", "Stale processing jobs detected, starting recovery", { count: stuckJobs.length });

    for (const job of stuckJobs) {
      const isFailedPermanently = job.attempts >= job.max_attempts;
      
      // إعادة المهمة للطابور أو تحويلها لقسم المهام الفاشلة نهائياً (Dead-letter Queue)
      await supabase
        .from("background_jobs")
        .update({
          status: isFailedPermanently ? "failed" : "queued",
          error_message: "Job timed out and was recovered by Health Monitor",
          updated_at: new Date().toISOString(),
        })
        .eq("id", job.id);
    }
  }
}
