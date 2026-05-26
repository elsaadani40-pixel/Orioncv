"use client";

import { useState } from "react";
import { FiCpu, FiTarget, FiTrendingUp } from "react-icons/fi";

type PaymentMethod = "card" | "vodafone_cash" | "orange_cash" | "fawry";

export default function PricingPage() {
  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState<PaymentMethod>("card");
  const [phone, setPhone] = useState("");

  async function handleUpgrade() {
    try {
      setLoading(true);
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ method, phone: phone || undefined, plan: "pro" }),
      });
      const data = await res.json();
      if (!data?.data?.url) throw new Error("فشلت عملية إنشاء جلسة الدفع الآمنة");
      window.location.href = data.data.url;
    } catch (err) {
      console.error(err);
      alert("فشل بدء عملية الدفع، يرجى التحقق من المدخلات ومحاولة الاتصال مجدداً");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black text-zinc-100 px-6 py-20 relative overflow-hidden" dir="rtl">
      <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="max-w-3xl mx-auto text-center mb-16 relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold font-heading text-white">اختر خطتك المهنية</h1>
        <p className="text-zinc-500 mt-4 text-base md:text-lg max-w-xl mx-auto">أطلق العنان لقدرات الذكاء الاصطناعي الكاملة لبناء مستقبل وظيفي مرموق مع Orion CV Pro.</p>
      </div>
      <div className="max-w-md mx-auto relative z-10">
        <div className="glass-card border border-white/[0.06] bg-zinc-950/80 p-8 rounded-3xl relative overflow-hidden">
          <span className="absolute top-4 left-4 bg-primary-500/10 text-primary-500 border border-primary-500/20 px-3 py-1 rounded-full text-xs font-semibold">الأكثر شعبية</span>
          <h2 className="text-2xl font-bold text-white mb-2">العضوية الاحترافية (Pro)</h2>
          <p className="text-zinc-400 text-sm mb-6">تحليلات ذكية غير محدودة، ومطابقة السيرة الذاتية مع الوظائف الشاغرة يومياً.</p>
          <div className="text-4xl font-bold text-white mb-6">10$ <span className="text-sm font-medium text-zinc-500">/ شهرياً</span></div>
          <div className="space-y-4 border-t border-white/[0.04] pt-6">
            <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">وسيلة الدفع المفضلة</label>
            <select value={method} onChange={(e) => setMethod(e.target.value as PaymentMethod)} className="w-full p-3 bg-black border border-white/[0.06] text-zinc-300 rounded-xl outline-none focus:border-primary-500 transition">
              <option value="card">البطاقة البنكية (فيزا / ماستركارد)</option>
              <option value="vodafone_cash">فودافون كاش (Vodafone Cash)</option>
              <option value="orange_cash">أورنج كاش (Orange Cash)</option>
              <option value="fawry">فوري (Fawry)</option>
            </select>
            {method !== "card" && (
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="رقم الهاتف المحمول (الخاص بالمحفظة)" type="tel" className="w-full p-3 bg-black border border-white/[0.06] text-zinc-300 rounded-xl outline-none focus:border-primary-500 transition" />
            )}
            <button onClick={handleUpgrade} disabled={loading} className="w-full mt-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold p-3.5 rounded-xl shadow-lg transition duration-200 disabled:opacity-50">
              {loading ? "جاري معالجة الطلب الآمن..." : "اشترك في الباقة الاحترافية"}
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 text-center">
        <div className="glass-card text-center flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-primary-500/10 text-primary-500 flex items-center justify-center mb-3"><FiCpu /></div>
          <h3 className="font-semibold text-white text-sm">تحسين السير بالذكاء الاصطناعي</h3>
        </div>
        <div className="glass-card text-center flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-primary-500/10 text-primary-500 flex items-center justify-center mb-3"><FiTarget /></div>
          <h3 className="font-semibold text-white text-sm">محرك المطابقة مع الوظائف</h3>
        </div>
        <div className="glass-card text-center flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-primary-500/10 text-primary-500 flex items-center justify-center mb-3"><FiTrendingUp /></div>
          <h3 className="font-semibold text-white text-sm">تتبع ورؤى تتبع الـ ATS الحية</h3>
        </div>
      </div>
    </div>
  );
}
