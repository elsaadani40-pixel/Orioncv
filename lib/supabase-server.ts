import { createSupabaseServer } from "@/lib/supabase/server";

// تصدير كائن موحد يتم إنشاؤه ديناميكياً لتلبية احتياجات الملفات الأخرى
export const supabaseServer = createSupabaseServer();
