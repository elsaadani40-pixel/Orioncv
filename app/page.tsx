import { Metadata } from 'next';
import Navbar from '@/components/marketing/navbar';
import Hero from '@/components/marketing/hero';
import Features from '@/components/marketing/features';
import AtsSimulation from '@/components/marketing/ats';
import FAQ from '@/components/marketing/faq';
import CTA from '@/components/marketing/cta';
import Footer from '@/components/marketing/footer';

export const metadata: Metadata = {
  title: "Orion CV - نظام تشغيل السيرة الذاتية الذكي بالذكاء الاصطناعي",
  description: "بناء وتعديل السيرة الذاتية بمساعدة الذكاء الاصطناعي والتوافق التام مع فحص الـ ATS",
  openGraph: {
    title: "Orion CV - نظام تشغيل السيرة الذاتية الذكي بالذكاء الاصطناعي",
    description: "بناء وتعديل السيرة الذاتية بمساعدة الذكاء الاصطناعي والتوافق التام مع فحص الـ ATS",
    url: "https://orioncv.ai",
    type: "website",
  },
};

export default function MarketingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-zinc-800 dark:text-zinc-100 transition-colors duration-300" dir="rtl">
      <Navbar />
      <Hero />
      <Features />
      <AtsSimulation />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
