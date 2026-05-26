import { createSupabaseServer } from "@/lib/supabase/server";
import { Telemetry } from "@/lib/core/observability/telemetry";
import { EventBus } from "../observability/event-bus";

export interface SagaStep {
  name: string;
  execute: () => Promise<void>;
  rollback: () => Promise<void>;
}

export class SagaOrchestrator {
  private steps: SagaStep[] = [];
  private executedSteps: SagaStep[] = [];

  addStep(step: SagaStep): this {
    this.steps.push(step);
    return this;
  }

  // تشغيل خط الأنابيب المتتابع غير المتزامن (Execute Saga Workflow)
  async execute(workflowId: string, userId: string): Promise<boolean> {
    const started = Date.now();
    Telemetry.info("saga.workflow.start", `Starting Saga Workflow: ${workflowId}`, { userId });

    for (const step of this.steps) {
      try {
        Telemetry.info("saga.step.execute", `Running step: ${step.name}`);
        await step.execute();
        this.executedSteps.push(step); // تسجيل الخطوات الناجحة للتراجع عنها في حال الفشل لاحقاً
      } catch (err: any) {
        Telemetry.error("saga.step.failed", `Failed step: ${step.name}`, { error: err.message });
        
        // تشغيل نظام التراجع التلقائي والتعافي الفوري (Rollback Mechanism)
        await this.rollback(workflowId, userId);
        return false;
      }
    }

    Telemetry.info("saga.workflow.success", `Saga Workflow completed successfully: ${workflowId}`, {
      durationMs: Date.now() - started,
    });

    // بث حدث إتمام المعاملة بنجاح عبر الـ EventBus الموحد
    await EventBus.emit({
      name: "CV_ANALYZED",
      userId,
      payload: { workflowId, status: "completed" }
    });

    return true;
  }

  // معالج التراجع والتعافي عند الأخطاء الحرجة (Saga Compensating Transactions)
  private async rollback(workflowId: string, userId: string) {
    Telemetry.warn("saga.rollback.start", `Initiating SAGA compensation/rollback for workflow: ${workflowId}`);

    // التراجع بشكل عكسي (من آخر خطوة نجحت إلى الأولى)
    for (const step of this.executedSteps.reverse()) {
      try {
        Telemetry.info("saga.rollback.step", `Compensating/Rolling back step: ${step.name}`);
        await step.rollback();
      } catch (err: any) {
        Telemetry.error("saga.rollback.fatal", `Compensation step failed: ${step.name}`, { error: err.message });
      }
    }

    Telemetry.warn("saga.rollback.completed", `SAGA Rollback completed for workflow: ${workflowId}`);
  }
}
