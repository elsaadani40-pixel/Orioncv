import { createSupabaseServer } from "@/lib/supabase/server";
import { Telemetry } from "@/lib/core/observability/telemetry";
import { canUseAI, deductCredit } from "@/lib/core/billing/credits";
import { getPaymentProvider } from "@/lib/core/payments";

export interface AICallConfig {
  userId: string;
  feature: "cv_analysis" | "copilot" | "roadmap";
  model: "gemini-1.5-flash" | "gpt-4o-mini";
  promptSizeTokens: number;
}

export class AIControlPlane {
  // فحص حارس السياسات الائتمانية والتشغيلية قبل الاستدعاء (Pre-execution Policy Check)
  static async validatePolicy(config: AICallConfig): Promise<{ allowed: boolean; error?: string }> {
    const supabase = await createSupabaseServer();

    // 1. جلب رصيد وحالة خطة العميل الحقيقية
    const { data: plan, error } = await supabase
      .from("user_plans")
      .select("*")
      .eq("user_id", config.userId)
      .maybeSingle();

    if (error || !plan) {
      return { allowed: false, error: "فشل التحقق من خطة الاشتراك الحالية" };
    }

    // 2. تطبيق حارس قيود الباقات لـ SaaS
    const isAllowed = canUseAI(plan);
    if (!isAllowed) {
      return { allowed: false, error: "لقد استنفدت رصيد النقاط المتاح لك، يرجى الترقية للاستمرار" };
    }

    Telemetry.info("ai.policy.validated", "AI Policy passed successfully", { userId: config.userId, feature: config.feature });
    return { allowed: true };
  }

  // تسجيل وحساب التكلفة الفعلية والخصم بعد الاستدعاء الناجح (Post-execution Financial Audit)
  static async recordExecution(config: AICallConfig, completionTokens: number): Promise<void> {
    const supabase = await createSupabaseServer();

    // 1. حساب التكلفة وتسجيلها في الـ Telemetry
    const totalCost = Telemetry.trackAICost(config.model, config.promptSizeTokens, completionTokens);

    // 2. خصم النقاط الائتمانية للعميل وحفظ التحديث
    const { data: plan } = await supabase
      .from("user_plans")
      .select("*")
      .eq("user_id", config.userId)
      .single();

    if (plan) {
      const updatedPlan = deductCredit(plan);
      
      await supabase
        .from("user_plans")
        .update({
          credits: updatedPlan.credits,
          updated_at: new Date().toISOString()
        })
        .eq("user_id", config.userId);
    }

    // 3. كتابة السجل المالي والتشغيلي للعملية في السيرفر (AI Execution Ledger)
    await supabase.from("usage_logs").insert({
      user_id: config.userId,
      query: `AI Call for feature: ${config.feature}`,
      route: config.feature,
      timestamp: new Date().toISOString()
    });

    Telemetry.info("ai.ledger.recorded", "AI execution recorded in ledger", {
      userId: config.userId,
      costUSD: totalCost,
    });
  }
}
